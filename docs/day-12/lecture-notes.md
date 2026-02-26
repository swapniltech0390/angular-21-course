# Day 12: Lecture Notes - State Management with Signals

## Signal-Based State Store

```typescript
@Injectable({ providedIn: 'root' })
export class TodoStore {
  // Private state
  private todos = signal<Todo[]>([]);
  private filter = signal<Filter>('all');
  
  // Public readonly signals
  readonly todos$ = this.todos.asReadonly();
  readonly filter$ = this.filter.asReadonly();
  
  // Computed state
  readonly filteredTodos = computed(() => {
    const todos = this.todos();
    const filter = this.filter();
    
    switch (filter) {
      case 'active': return todos.filter(t => !t.completed);
      case 'completed': return todos.filter(t => t.completed);
      default: return todos;
    }
  });
  
  readonly stats = computed(() => ({
    total: this.todos().length,
    active: this.todos().filter(t => !t.completed).length,
    completed: this.todos().filter(t => t.completed).length
  }));
  
  // Actions
  addTodo(text: string) {
    const todo: Todo = {
      id: Date.now(),
      text,
      completed: false
    };
    this.todos.update(todos => [...todos, todo]);
  }
  
  toggleTodo(id: number) {
    this.todos.update(todos =>
      todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  }
  
  deleteTodo(id: number) {
    this.todos.update(todos => todos.filter(t => t.id !== id));
  }
  
  setFilter(filter: Filter) {
    this.filter.set(filter);
  }
}
```

## Global State Pattern

```typescript
// State interface
interface AppState {
  user: User | null;
  cart: CartItem[];
  theme: 'light' | 'dark';
}

@Injectable({ providedIn: 'root' })
export class StateService {
  private state = signal<AppState>({
    user: null,
    cart: [],
    theme: 'light'
  });
  
  // Selectors
  readonly user = computed(() => this.state().user);
  readonly cart = computed(() => this.state().cart);
  readonly theme = computed(() => this.state().theme);
  readonly cartTotal = computed(() =>
    this.state().cart.reduce((sum, item) => sum + item.price, 0)
  );
  
  // Actions
  setUser(user: User | null) {
    this.state.update(s => ({ ...s, user }));
  }
  
  addToCart(item: CartItem) {
    this.state.update(s => ({
      ...s,
      cart: [...s.cart, item]
    }));
  }
  
  toggleTheme() {
    this.state.update(s => ({
      ...s,
      theme: s.theme === 'light' ? 'dark' : 'light'
    }));
  }
}
```

## Async State Management

```typescript
@Injectable({ providedIn: 'root' })
export class AsyncStateService {
  private http = inject(HttpClient);
  
  private data = signal<Data[]>([]);
  private loading = signal(false);
  private error = signal<string | null>(null);
  
  readonly data$ = this.data.asReadonly();
  readonly loading$ = this.loading.asReadonly();
  readonly error$ = this.error.asReadonly();
  
  readonly isEmpty = computed(() => 
    !this.loading() && this.data().length === 0
  );
  
  async loadData() {
    this.loading.set(true);
    this.error.set(null);
    
    try {
      const data = await firstValueFrom(
        this.http.get<Data[]>('/api/data')
      );
      this.data.set(data);
    } catch (err) {
      this.error.set(err.message);
    } finally {
      this.loading.set(false);
    }
  }
}
```

## State Persistence

```typescript
@Injectable({ providedIn: 'root' })
export class PersistentStore {
  private state = signal<State>(this.loadFromStorage());
  
  constructor() {
    effect(() => {
      const state = this.state();
      localStorage.setItem('app-state', JSON.stringify(state));
    });
  }
  
  private loadFromStorage(): State {
    const stored = localStorage.getItem('app-state');
    return stored ? JSON.parse(stored) : defaultState;
  }
  
  updateState(updates: Partial<State>) {
    this.state.update(s => ({ ...s, ...updates }));
  }
}
```

## Optimistic Updates

```typescript
@Injectable({ providedIn: 'root' })
export class OptimisticStore {
  private items = signal<Item[]>([]);
  
  async addItem(item: Item) {
    // Optimistic update
    const tempId = Date.now();
    const tempItem = { ...item, id: tempId };
    this.items.update(items => [...items, tempItem]);
    
    try {
      // Server request
      const savedItem = await firstValueFrom(
        this.http.post<Item>('/api/items', item)
      );
      
      // Replace temp with real
      this.items.update(items =>
        items.map(i => i.id === tempId ? savedItem : i)
      );
    } catch (error) {
      // Rollback on error
      this.items.update(items =>
        items.filter(i => i.id !== tempId)
      );
      throw error;
    }
  }
}
```

## Summary

- **Signal Stores** - Reactive state management
- **Computed State** - Derived values
- **Actions** - State mutations
- **Async State** - Loading/error handling
- **Persistence** - LocalStorage sync
- **Optimistic Updates** - Better UX

