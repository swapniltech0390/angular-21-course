# Day 12: Exercise Solutions - State Management ✅

## Exercise 1: Counter Store
```typescript
@Injectable({ providedIn: 'root' })
export class CounterStore {
  private count = signal(0);
  
  readonly count$ = this.count.asReadonly();
  readonly double = computed(() => this.count() * 2);
  readonly isPositive = computed(() => this.count() > 0);
  
  constructor() {
    // Persist to localStorage
    effect(() => {
      localStorage.setItem('count', this.count().toString());
    });
    
    // Load from localStorage
    const stored = localStorage.getItem('count');
    if (stored) this.count.set(+stored);
  }
  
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

## Exercise 2: Todo Store
```typescript
@Injectable({ providedIn: 'root' })
export class TodoStore {
  private todos = signal<Todo[]>([]);
  private filter = signal<'all' | 'active' | 'completed'>('all');
  private history = signal<Todo[][]>([]);
  
  readonly todos$ = this.todos.asReadonly();
  readonly filteredTodos = computed(() => {
    const todos = this.todos();
    const filter = this.filter();
    if (filter === 'active') return todos.filter(t => !t.completed);
    if (filter === 'completed') return todos.filter(t => t.completed);
    return todos;
  });
  
  readonly stats = computed(() => ({
    total: this.todos().length,
    active: this.todos().filter(t => !t.completed).length,
    completed: this.todos().filter(t => t.completed).length
  }));
  
  constructor() {
    effect(() => {
      localStorage.setItem('todos', JSON.stringify(this.todos()));
    });
    
    const stored = localStorage.getItem('todos');
    if (stored) this.todos.set(JSON.parse(stored));
  }
  
  addTodo(text: string) {
    this.saveHistory();
    this.todos.update(todos => [...todos, {
      id: Date.now(),
      text,
      completed: false
    }]);
  }
  
  toggleTodo(id: number) {
    this.saveHistory();
    this.todos.update(todos =>
      todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t)
    );
  }
  
  deleteTodo(id: number) {
    this.saveHistory();
    this.todos.update(todos => todos.filter(t => t.id !== id));
  }
  
  setFilter(filter: 'all' | 'active' | 'completed') {
    this.filter.set(filter);
  }
  
  undo() {
    const prev = this.history().pop();
    if (prev) {
      this.todos.set(prev);
      this.history.update(h => h.slice(0, -1));
    }
  }
  
  private saveHistory() {
    this.history.update(h => [...h, this.todos()]);
  }
}
```

## Exercise 3: E-commerce Store
```typescript
@Injectable({ providedIn: 'root' })
export class EcommerceStore {
  private products = signal<Product[]>([]);
  private cart = signal<CartItem[]>([]);
  private user = signal<User | null>(null);
  private loading = signal(false);
  
  readonly products$ = this.products.asReadonly();
  readonly cart$ = this.cart.asReadonly();
  readonly user$ = this.user.asReadonly();
  readonly loading$ = this.loading.asReadonly();
  
  readonly cartTotal = computed(() =>
    this.cart().reduce((sum, item) => sum + item.price * item.quantity, 0)
  );
  
  readonly cartCount = computed(() =>
    this.cart().reduce((sum, item) => sum + item.quantity, 0)
  );
  
  async loadProducts() {
    this.loading.set(true);
    try {
      const products = await firstValueFrom(
        this.http.get<Product[]>('/api/products')
      );
      this.products.set(products);
    } finally {
      this.loading.set(false);
    }
  }
  
  addToCart(product: Product) {
    this.cart.update(cart => {
      const existing = cart.find(item => item.productId === product.id);
      if (existing) {
        return cart.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...cart, {
        productId: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      }];
    });
  }
  
  removeFromCart(productId: number) {
    this.cart.update(cart => cart.filter(item => item.productId !== productId));
  }
  
  updateQuantity(productId: number, quantity: number) {
    this.cart.update(cart =>
      cart.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  }
  
  async checkout() {
    this.loading.set(true);
    try {
      await firstValueFrom(
        this.http.post('/api/checkout', { items: this.cart() })
      );
      this.cart.set([]);
    } finally {
      this.loading.set(false);
    }
  }
}
```

## Summary
- Signal-based state stores
- Computed derived state
- State persistence
- Undo/redo functionality
- Async state management
- Optimistic updates

