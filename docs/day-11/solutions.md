# Day 11: Exercise Solutions - HTTP Client & API ✅

## Exercise 1: User List
```typescript
@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  private users = signal<User[]>([]);
  private loading = signal(false);
  private error = signal<string | null>(null);
  
  readonly users$ = this.users.asReadonly();
  readonly loading$ = this.loading.asReadonly();
  readonly error$ = this.error.asReadonly();
  
  loadUsers() {
    this.loading.set(true);
    this.error.set(null);
    
    this.http.get<User[]>('/api/users').pipe(
      retry(3),
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: users => this.users.set(users),
      error: err => this.error.set(err.message)
    });
  }
}

@Component({
  template: `
    @if (service.loading$()) {
      <p>Loading...</p>
    } @else if (service.error$()) {
      <p class="error">{{ service.error$() }}</p>
      <button (click)="service.loadUsers()">Retry</button>
    } @else {
      @for (user of service.users$(); track user.id) {
        <div>{{ user.name }}</div>
      }
    }
  `
})
export class UserListComponent {
  service = inject(UserService);
  
  ngOnInit() {
    this.service.loadUsers();
  }
}
```

## Exercise 2: CRUD Operations
```typescript
@Injectable({ providedIn: 'root' })
export class CrudService {
  private http = inject(HttpClient);
  private items = signal<Item[]>([]);
  
  readonly items$ = this.items.asReadonly();
  
  loadItems() {
    return this.http.get<Item[]>('/api/items').pipe(
      tap(items => this.items.set(items))
    );
  }
  
  createItem(item: Item) {
    // Optimistic update
    this.items.update(items => [...items, item]);
    
    return this.http.post<Item>('/api/items', item).pipe(
      tap(savedItem => {
        this.items.update(items =>
          items.map(i => i === item ? savedItem : i)
        );
      }),
      catchError(err => {
        // Rollback on error
        this.items.update(items => items.filter(i => i !== item));
        return throwError(() => err);
      })
    );
  }
  
  updateItem(id: number, updates: Partial<Item>) {
    return this.http.put<Item>(`/api/items/${id}`, updates).pipe(
      tap(updated => {
        this.items.update(items =>
          items.map(i => i.id === id ? updated : i)
        );
      })
    );
  }
  
  deleteItem(id: number) {
    return this.http.delete(`/api/items/${id}`).pipe(
      tap(() => {
        this.items.update(items => items.filter(i => i.id !== id));
      })
    );
  }
}
```

## Exercise 3: API Service Layer
```typescript
// HTTP Interceptor
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  if (token) {
    req = req.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }
  return next(req);
};

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError(error => {
      console.error('HTTP Error:', error);
      return throwError(() => error);
    })
  );
};

// Caching Service
@Injectable({ providedIn: 'root' })
export class CacheService {
  private cache = new Map<string, Observable<any>>();
  
  get<T>(key: string, request: Observable<T>): Observable<T> {
    if (!this.cache.has(key)) {
      this.cache.set(key, request.pipe(shareReplay(1)));
    }
    return this.cache.get(key)!;
  }
  
  clear(key?: string) {
    key ? this.cache.delete(key) : this.cache.clear();
  }
}

// API Service
@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private cache = inject(CacheService);
  
  get<T>(url: string, useCache = false): Observable<T> {
    const request = this.http.get<T>(url).pipe(
      retry({ count: 3, delay: 1000 })
    );
    return useCache ? this.cache.get(url, request) : request;
  }
}
```

## Summary
- HttpClient for API requests
- Loading and error states
- Retry logic
- HTTP interceptors
- Caching strategies
- Optimistic updates

