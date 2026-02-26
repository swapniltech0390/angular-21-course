# Day 11: Lecture Notes - HTTP Client & API Integration

## HTTP Client Setup

```typescript
import { provideHttpClient } from '@angular/common/http';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient()
  ]
});
```

## Basic HTTP Requests

```typescript
@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private apiUrl = 'https://api.example.com';
  
  // GET
  getItems(): Observable<Item[]> {
    return this.http.get<Item[]>(`${this.apiUrl}/items`);
  }
  
  // POST
  createItem(item: Item): Observable<Item> {
    return this.http.post<Item>(`${this.apiUrl}/items`, item);
  }
  
  // PUT
  updateItem(id: number, item: Item): Observable<Item> {
    return this.http.put<Item>(`${this.apiUrl}/items/${id}`, item);
  }
  
  // DELETE
  deleteItem(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/items/${id}`);
  }
}
```

## HTTP Headers

```typescript
const headers = new HttpHeaders({
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${token}`
});

this.http.get(url, { headers });
```

## HTTP Interceptors

```typescript
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();
  
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }
  
  return next(req);
};

// Provide
provideHttpClient(
  withInterceptors([authInterceptor])
)
```

## Error Handling

```typescript
getItems(): Observable<Item[]> {
  return this.http.get<Item[]>(this.apiUrl).pipe(
    catchError(error => {
      console.error('Error:', error);
      return of([]);
    }),
    retry(3)
  );
}
```

## Loading States

```typescript
@Injectable({ providedIn: 'root' })
export class DataService {
  private http = inject(HttpClient);
  
  private data = signal<Data[]>([]);
  private loading = signal(false);
  private error = signal<string | null>(null);
  
  readonly data$ = this.data.asReadonly();
  readonly loading$ = this.loading.asReadonly();
  readonly error$ = this.error.asReadonly();
  
  loadData() {
    this.loading.set(true);
    this.error.set(null);
    
    this.http.get<Data[]>(this.apiUrl).pipe(
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: data => this.data.set(data),
      error: err => this.error.set(err.message)
    });
  }
}
```

## Caching

```typescript
@Injectable({ providedIn: 'root' })
export class CachedApiService {
  private http = inject(HttpClient);
  private cache = new Map<string, Observable<any>>();
  
  get<T>(url: string): Observable<T> {
    if (!this.cache.has(url)) {
      this.cache.set(url, this.http.get<T>(url).pipe(
        shareReplay(1)
      ));
    }
    return this.cache.get(url)!;
  }
  
  clearCache(url?: string) {
    if (url) {
      this.cache.delete(url);
    } else {
      this.cache.clear();
    }
  }
}
```

## 🆕 Resource API - The Modern Way {#resource-api}

### What is the Resource API?

**NEW in Angular 21!** 🎉

The Resource API is Angular's new declarative way to handle async data loading. It simplifies the common pattern of loading data, tracking loading states, and handling errors.

Think of it as a built-in solution for the loading/error/data pattern we've been writing manually for years!

### The Problem It Solves

Here's what we typically do with HttpClient:

```typescript
// ❌ The old way - lots of boilerplate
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
      finalize(() => this.loading.set(false))
    ).subscribe({
      next: data => this.users.set(data),
      error: err => this.error.set(err.message)
    });
  }
}
```

That's a lot of code for something we do constantly! And we have to remember to:
- Set loading to true before the request
- Set loading to false after (success or error)
- Handle errors properly
- Update the data signal

### The Resource API Solution

```typescript
import { resource } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserService {
  private http = inject(HttpClient);
  
  // ✅ The new way - clean and declarative!
  users = resource({
    loader: () => this.http.get<User[]>('/api/users')
  });
}
```

That's it! The Resource API automatically handles:
- Loading states
- Error states
- Data storage
- Reactive updates

### Using Resources in Components

```typescript
@Component({
  selector: 'app-users',
  template: `
    <div>
      @if (users.isLoading()) {
        <p>Loading users...</p>
      } @else if (users.error()) {
        <p class="error">Error: {{ users.error() }}</p>
      } @else {
        <ul>
          @for (user of users.value(); track user.id) {
            <li>{{ user.name }}</li>
          }
        </ul>
      }
    </div>
  `
})
export class UsersComponent {
  private userService = inject(UserService);
  users = this.userService.users;
}
```

### Resource Properties

Every resource gives you these reactive signals:

```typescript
users = resource({
  loader: () => this.http.get<User[]>('/api/users')
});

// Check loading state
users.isLoading()  // Signal<boolean>

// Get the data
users.value()      // Signal<User[] | undefined>

// Check for errors
users.error()      // Signal<Error | undefined>

// Check if loaded successfully
users.hasValue()   // Signal<boolean>

// Get current status
users.status()     // Signal<'idle' | 'loading' | 'error' | 'success'>
```

### Resources with Parameters

Resources can react to signal changes:

```typescript
@Component({
  selector: 'app-user-detail',
  template: `
    <input 
      type="number" 
      [value]="userId()" 
      (input)="userId.set(+$any($event.target).value)"
    />
    
    @if (user.isLoading()) {
      <p>Loading...</p>
    } @else if (user.value(); as userData) {
      <div>
        <h2>{{ userData.name }}</h2>
        <p>{{ userData.email }}</p>
      </div>
    }
  `
})
export class UserDetailComponent {
  private http = inject(HttpClient);
  
  // Source signal
  userId = signal(1);
  
  // Resource that reloads when userId changes
  user = resource({
    request: () => ({ id: this.userId() }),
    loader: ({ request }) => 
      this.http.get<User>(`/api/users/${request.id}`)
  });
}
```

**How it works**:
1. When `userId` changes, the resource automatically reloads
2. Loading state is tracked automatically
3. Previous data is cleared during reload
4. Errors are handled gracefully

### Real-World Example: Search with Debounce

```typescript
import { Component, signal, resource } from '@angular/core';
import { debounceTime, switchMap } from 'rxjs/operators';

@Component({
  selector: 'app-search',
  template: `
    <input 
      type="text" 
      [value]="searchTerm()" 
      (input)="searchTerm.set($any($event.target).value)"
      placeholder="Search products..."
    />
    
    @if (results.isLoading()) {
      <p>Searching...</p>
    } @else if (results.error()) {
      <p class="error">Search failed</p>
    } @else if (results.value(); as products) {
      <div class="results">
        @if (products.length === 0) {
          <p>No results found</p>
        } @else {
          @for (product of products; track product.id) {
            <div class="product">{{ product.name }}</div>
          }
        }
      </div>
    }
  `
})
export class SearchComponent {
  private http = inject(HttpClient);
  
  searchTerm = signal('');
  
  results = resource({
    request: () => ({ term: this.searchTerm() }),
    loader: ({ request }) => {
      // Don't search for empty terms
      if (!request.term) {
        return of([]);
      }
      
      return this.http.get<Product[]>('/api/search', {
        params: { q: request.term }
      });
    }
  });
}
```

### Resource with Manual Reload

Sometimes you need to reload data manually:

```typescript
@Component({
  selector: 'app-posts',
  template: `
    <button (click)="posts.reload()">Refresh</button>
    
    @if (posts.isLoading()) {
      <p>Loading posts...</p>
    } @else {
      @for (post of posts.value(); track post.id) {
        <article>{{ post.title }}</article>
      }
    }
  `
})
export class PostsComponent {
  private http = inject(HttpClient);
  
  posts = resource({
    loader: () => this.http.get<Post[]>('/api/posts')
  });
  
  // Call posts.reload() to manually refresh
}
```

### Resource vs Traditional HttpClient

| Feature | Traditional HttpClient | Resource API |
|---------|----------------------|--------------|
| Loading state | Manual tracking | ✅ Automatic |
| Error handling | Manual try/catch | ✅ Automatic |
| Data storage | Manual signal | ✅ Automatic |
| Reactive updates | Manual effect | ✅ Automatic |
| Boilerplate | High | ✅ Minimal |
| Type safety | Good | ✅ Excellent |

### Advanced Pattern: Dependent Resources

```typescript
@Component({
  selector: 'app-user-posts',
  template: `
    <select [value]="userId()" (change)="userId.set(+$any($event.target).value)">
      @for (user of users.value(); track user.id) {
        <option [value]="user.id">{{ user.name }}</option>
      }
    </select>
    
    @if (posts.isLoading()) {
      <p>Loading posts...</p>
    } @else {
      @for (post of posts.value(); track post.id) {
        <article>{{ post.title }}</article>
      }
    }
  `
})
export class UserPostsComponent {
  private http = inject(HttpClient);
  
  userId = signal(1);
  
  // First resource: load all users
  users = resource({
    loader: () => this.http.get<User[]>('/api/users')
  });
  
  // Second resource: load posts for selected user
  posts = resource({
    request: () => ({ userId: this.userId() }),
    loader: ({ request }) => 
      this.http.get<Post[]>(`/api/users/${request.userId}/posts`)
  });
}
```

### Resource with Caching

```typescript
@Injectable({ providedIn: 'root' })
export class CachedDataService {
  private http = inject(HttpClient);
  private cache = new Map<string, any>();
  
  createCachedResource<T>(url: string) {
    return resource({
      loader: () => {
        // Check cache first
        if (this.cache.has(url)) {
          return of(this.cache.get(url));
        }
        
        // Load from API and cache
        return this.http.get<T>(url).pipe(
          tap(data => this.cache.set(url, data))
        );
      }
    });
  }
}
```

### When to Use Resource API

**Use Resource API when**:
- ✅ Loading data from APIs
- ✅ You need loading/error states
- ✅ Data should reload when dependencies change
- ✅ You want declarative data loading

**Use Traditional HttpClient when**:
- ✅ You need fine-grained control over the request
- ✅ Complex request orchestration
- ✅ You're already using RxJS operators extensively
- ✅ Mutations (POST/PUT/DELETE) - Resources are for reads

### Resource Best Practices

**DO**:
- ✅ Use resources for GET requests
- ✅ Leverage automatic loading/error states
- ✅ Use request() for reactive parameters
- ✅ Handle empty states in templates

**DON'T**:
- ❌ Use for mutations (use HttpClient directly)
- ❌ Forget to handle loading and error states
- ❌ Ignore the hasValue() check before accessing value()
- ❌ Overuse - simple one-time requests might not need it

### Migration from HttpClient

```typescript
// ❌ Before: Manual state management
export class OldComponent {
  private http = inject(HttpClient);
  
  data = signal<Data[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  
  loadData() {
    this.loading.set(true);
    this.http.get<Data[]>('/api/data').subscribe({
      next: d => this.data.set(d),
      error: e => this.error.set(e.message),
      complete: () => this.loading.set(false)
    });
  }
}

// ✅ After: Resource API
export class NewComponent {
  private http = inject(HttpClient);
  
  data = resource({
    loader: () => this.http.get<Data[]>('/api/data')
  });
  
  // Access with: data.value(), data.isLoading(), data.error()
}
```

### Summary: Resource API

The Resource API is Angular 21's answer to the common async data loading pattern. It:
- Eliminates boilerplate for loading/error/data states
- Provides reactive, signal-based data loading
- Automatically reloads when dependencies change
- Makes your code cleaner and more maintainable

Think of it as "Signals meet HTTP" - the perfect combination! 🚀

---

## Summary

- **HttpClient** - Make HTTP requests
- **Observables** - Async data streams
- **Interceptors** - Request/response middleware
- **Error Handling** - Catch and retry
- **Loading States** - Track request status
- **Caching** - Optimize requests
- **Resource API** - NEW! Declarative async data loading

