# Day 7: Lecture Notes - Services & Dependency Injection

## Introduction

Services are singleton objects that encapsulate business logic, data access, and shared functionality. Dependency Injection (DI) is Angular's system for providing these services to components.

## Creating Services

### Basic Service

```typescript
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataService {
  getData() {
    return ['Item 1', 'Item 2', 'Item 3'];
  }
}
```

### Service with Signals

```typescript
@Injectable({
  providedIn: 'root'
})
export class CounterService {
  private count = signal(0);
  
  readonly count$ = this.count.asReadonly();
  
  increment() {
    this.count.update(n => n + 1);
  }
  
  decrement() {
    this.count.update(n => n - 1);
  }
  
  reset() {
    this.count.set(0);
  }
}
```

---

## Dependency Injection

### Constructor Injection

```typescript
@Component({
  selector: 'app-user-list'
})
export class UserListComponent {
  constructor(private userService: UserService) {}
  
  ngOnInit() {
    this.users = this.userService.getUsers();
  }
}
```

### inject() Function (Angular 14+)

```typescript
@Component({
  selector: 'app-user-list'
})
export class UserListComponent {
  private userService = inject(UserService);
  private router = inject(Router);
  
  users = this.userService.getUsers();
}
```

---

## Provider Scopes

### Root Level (Singleton)

```typescript
@Injectable({
  providedIn: 'root'
})
export class GlobalService {
  // Single instance app-wide
}
```

### Component Level

```typescript
@Component({
  selector: 'app-local',
  providers: [LocalService]
})
export class LocalComponent {
  // New instance per component
  constructor(private local: LocalService) {}
}
```

### Platform Level

```typescript
@Injectable({
  providedIn: 'platform'
})
export class PlatformService {
  // Shared across multiple Angular apps
}
```

---

## Service Patterns

### State Management Service

```typescript
@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items = signal<Product[]>([]);
  
  readonly items$ = this.items.asReadonly();
  readonly total = computed(() => 
    this.items().reduce((sum, item) => sum + item.price, 0)
  );
  readonly itemCount = computed(() => this.items().length);
  
  addItem(product: Product) {
    this.items.update(items => [...items, product]);
  }
  
  removeItem(productId: number) {
    this.items.update(items => 
      items.filter(item => item.id !== productId)
    );
  }
  
  clear() {
    this.items.set([]);
  }
}
```

### HTTP Service

```typescript
@Injectable({
  providedIn: 'root'
})
export class UserService {
  private http = inject(HttpClient);
  private apiUrl = 'https://api.example.com/users';
  
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }
  
  getUser(id: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`);
  }
  
  createUser(user: User): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }
  
  updateUser(id: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${id}`, user);
  }
  
  deleteUser(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
```

### Caching Service

```typescript
@Injectable({
  providedIn: 'root'
})
export class CacheService {
  private cache = new Map<string, { data: any; timestamp: number }>();
  private ttl = 5 * 60 * 1000; // 5 minutes
  
  get<T>(key: string): T | null {
    const cached = this.cache.get(key);
    if (!cached) return null;
    
    if (Date.now() - cached.timestamp > this.ttl) {
      this.cache.delete(key);
      return null;
    }
    
    return cached.data as T;
  }
  
  set(key: string, data: any): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now()
    });
  }
  
  clear(key?: string): void {
    if (key) {
      this.cache.delete(key);
    } else {
      this.cache.clear();
    }
  }
}
```

---

## Injection Tokens

### Creating Tokens

```typescript
import { InjectionToken } from '@angular/core';

export const API_URL = new InjectionToken<string>('api.url');
export const CONFIG = new InjectionToken<AppConfig>('app.config');
```

### Providing Values

```typescript
@Component({
  providers: [
    { provide: API_URL, useValue: 'https://api.example.com' }
  ]
})
export class AppComponent {
  constructor(@Inject(API_URL) private apiUrl: string) {
    console.log(apiUrl); // 'https://api.example.com'
  }
}
```

### Factory Providers

```typescript
export function loggerFactory(config: AppConfig): Logger {
  return config.production 
    ? new ProductionLogger() 
    : new DevelopmentLogger();
}

@Component({
  providers: [
    {
      provide: Logger,
      useFactory: loggerFactory,
      deps: [AppConfig]
    }
  ]
})
```

---

## Service Communication

### Event Bus Service

```typescript
@Injectable({
  providedIn: 'root'
})
export class EventBusService {
  private events = new Map<string, Subject<any>>();
  
  emit(event: string, data?: any): void {
    if (!this.events.has(event)) {
      this.events.set(event, new Subject());
    }
    this.events.get(event)!.next(data);
  }
  
  on<T>(event: string): Observable<T> {
    if (!this.events.has(event)) {
      this.events.set(event, new Subject());
    }
    return this.events.get(event)!.asObservable();
  }
}
```

### Notification Service

```typescript
@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notifications = signal<Notification[]>([]);
  
  readonly notifications$ = this.notifications.asReadonly();
  
  success(message: string) {
    this.add({ type: 'success', message });
  }
  
  error(message: string) {
    this.add({ type: 'error', message });
  }
  
  info(message: string) {
    this.add({ type: 'info', message });
  }
  
  private add(notification: Notification) {
    this.notifications.update(n => [...n, notification]);
    
    setTimeout(() => {
      this.remove(notification);
    }, 5000);
  }
  
  remove(notification: Notification) {
    this.notifications.update(n => 
      n.filter(item => item !== notification)
    );
  }
}
```

---

## Best Practices

### 1. Use providedIn: 'root'

```typescript
// ✅ Good - tree-shakeable
@Injectable({ providedIn: 'root' })

// ❌ Bad - must be in providers array
@Injectable()
```

### 2. Single Responsibility

```typescript
// ✅ Good - focused service
@Injectable({ providedIn: 'root' })
export class UserService {
  getUsers() {}
  getUser(id) {}
}

// ❌ Bad - doing too much
@Injectable({ providedIn: 'root' })
export class AppService {
  getUsers() {}
  getProducts() {}
  getOrders() {}
}
```

### 3. Use Signals for State

```typescript
// ✅ Good - reactive with signals
private data = signal<Data[]>([]);
readonly data$ = this.data.asReadonly();

// ❌ Bad - not reactive
private data: Data[] = [];
getData() { return this.data; }
```

### 4. Inject Dependencies

```typescript
// ✅ Good - testable
constructor(private http: HttpClient) {}

// ❌ Bad - hard to test
getData() {
  const http = new HttpClient();
}
```

---

## Summary

- **Services** - Encapsulate business logic
- **@Injectable** - Makes class injectable
- **providedIn** - Defines scope
- **DI** - Automatic dependency resolution
- **Injection Tokens** - For non-class dependencies
- **Patterns** - State management, HTTP, caching

Services and DI are fundamental to building maintainable Angular applications!

