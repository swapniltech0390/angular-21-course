# Day 2: Exercise Solutions - Signals & Reactivity ✅

Welcome to the solutions! Remember, there's often more than one way to solve a problem. These solutions show one approach, but yours might be different - and that's totally okay! 👍

## Exercise 1 Solution: Signal Basics - Counter App

### The Complete Code

```typescript
import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="counter-container">
      <h1>🔢 Signal Counter</h1>
      
      <div class="count-display" [class]="status().toLowerCase()">
        <span class="count">{{ count() }}</span>
        <span class="status-badge">{{ status() }}</span>
      </div>
      
      <div class="button-group">
        <button (click)="decrement()" class="btn btn-decrement">
          ➖ Decrement
        </button>
        <button (click)="reset()" class="btn btn-reset">
          🔄 Reset
        </button>
        <button (click)="increment()" class="btn btn-increment">
          ➕ Increment
        </button>
      </div>
      
      <!-- Bonus: Larger increments -->
      <div class="bonus-controls">
        <button (click)="incrementBy(5)" class="btn btn-small">+5</button>
        <button (click)="incrementBy(10)" class="btn btn-small">+10</button>
        <button (click)="decrementBy(5)" class="btn btn-small">-5</button>
        <button (click)="decrementBy(10)" class="btn btn-small">-10</button>
      </div>
      
      <!-- Bonus: Double value -->
      <p class="info">Double: {{ double() }}</p>
    </div>
  `,
  styles: [`
    .counter-container {
      max-width: 500px;
      margin: 50px auto;
      padding: 30px;
      text-align: center;
      background: #f5f5f5;
      border-radius: 12px;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    
    .count-display {
      margin: 30px 0;
      padding: 40px;
      border-radius: 8px;
      transition: all 0.3s ease;
    }
    
    .count-display.positive {
      background: #d4edda;
      border: 2px solid #28a745;
    }
    
    .count-display.negative {
      background: #f8d7da;
      border: 2px solid #dc3545;
    }
    
    .count-display.zero {
      background: #fff3cd;
      border: 2px solid #ffc107;
    }
    
    .count {
      display: block;
      font-size: 72px;
      font-weight: bold;
      margin-bottom: 10px;
    }
    
    .status-badge {
      display: inline-block;
      padding: 8px 16px;
      border-radius: 20px;
      font-size: 18px;
      font-weight: 600;
      background: white;
    }
    
    .button-group {
      display: flex;
      gap: 15px;
      justify-content: center;
      margin: 20px 0;
    }
    
    .btn {
      padding: 12px 24px;
      font-size: 16px;
      border: none;
      border-radius: 6px;
      cursor: pointer;
      transition: all 0.2s ease;
    }
    
    .btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }
    
    .btn-increment {
      background: #28a745;
      color: white;
    }
    
    .btn-decrement {
      background: #dc3545;
      color: white;
    }
    
    .btn-reset {
      background: #6c757d;
      color: white;
    }
    
    .bonus-controls {
      display: flex;
      gap: 10px;
      justify-content: center;
      margin: 20px 0;
    }
    
    .btn-small {
      padding: 8px 16px;
      font-size: 14px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    
    .info {
      margin-top: 20px;
      font-size: 18px;
      color: #666;
    }
  `]
})
export class AppComponent {
  // The main count signal
  count = signal(0);
  
  // Computed signal for status
  status = computed(() => {
    const value = this.count();
    if (value > 0) return 'Positive';
    if (value < 0) return 'Negative';
    return 'Zero';
  });
  
  // Bonus: Computed signal for double value
  double = computed(() => this.count() * 2);
  
  // Basic methods
  increment() {
    this.count.update(n => n + 1);
  }
  
  decrement() {
    this.count.update(n => n - 1);
  }
  
  reset() {
    this.count.set(0);
  }
  
  // Bonus: Methods for larger increments
  incrementBy(amount: number) {
    this.count.update(n => n + amount);
  }
  
  decrementBy(amount: number) {
    this.count.update(n => n - amount);
  }
}
```

### Key Concepts Explained

#### 1. Creating Signals
```typescript
count = signal(0);
```
- Use `signal()` to create a writable signal
- Pass the initial value as an argument
- The signal is now a reactive data source

#### 2. Reading Signal Values
```typescript
const value = this.count();
```
- Call the signal like a function with `()`
- This is how you read the current value
- Angular tracks this read for reactivity

#### 3. Updating Signals
```typescript
// Using set() - replaces the value
this.count.set(0);

// Using update() - transforms the current value
this.count.update(n => n + 1);
```
- `set()` replaces the entire value
- `update()` receives the current value and returns the new value
- Use `update()` when the new value depends on the old value

#### 4. Computed Signals
```typescript
status = computed(() => {
  const value = this.count();
  if (value > 0) return 'Positive';
  if (value < 0) return 'Negative';
  return 'Zero';
});
```
- `computed()` creates a derived signal
- Automatically recalculates when dependencies change
- Read-only - you can't set or update computed signals
- Memoized - only recalculates when dependencies change

#### 5. Template Integration
```typescript
<span class="count">{{ count() }}</span>
<span class="status-badge">{{ status() }}</span>
```
- Use signals in templates by calling them with `()`
- Angular automatically subscribes and updates the view
- No need for manual subscription management

### Common Mistakes to Avoid

1. **Forgetting the `()` when reading**
```typescript
// ❌ Wrong
console.log(this.count);

// ✅ Correct
console.log(this.count());
```

2. **Trying to mutate the value directly**
```typescript
// ❌ Wrong
this.count = 5;

// ✅ Correct
this.count.set(5);
```

3. **Trying to update a computed signal**
```typescript
// ❌ Wrong - computed signals are read-only
this.status.set('Positive');

// ✅ Correct - update the source signal
this.count.set(1);
```

---

## Exercise 2 Solution: Shopping Cart with Signals

### The Complete Code

```typescript
import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  price: number;
  image?: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart-container">
      <h1>🛒 Shopping Cart with Signals</h1>
      
      <div class="layout">
        <!-- Products Section -->
        <div class="products-section">
          <h2>Products</h2>
          <div class="product-grid">
            @for (product of products(); track product.id) {
              <div class="product-card">
                <h3>{{ product.name }}</h3>
                <p class="price">\${{ product.price.toFixed(2) }}</p>
                <button (click)="addToCart(product)" class="btn btn-add">
                  Add to Cart
                </button>
              </div>
            }
          </div>
        </div>
        
        <!-- Cart Section -->
        <div class="cart-section">
          <h2>Your Cart ({{ itemCount() }} items)</h2>
          
          @if (cartItems().length === 0) {
            <p class="empty-cart">Your cart is empty</p>
          } @else {
            <div class="cart-items">
              @for (item of cartItems(); track item.id) {
                <div class="cart-item">
                  <div class="item-info">
                    <span class="item-name">{{ item.name }}</span>
                    <span class="item-price">\${{ item.price.toFixed(2) }}</span>
                  </div>
                  <button (click)="removeFromCart(item.id)" class="btn-remove">
                    Remove
                  </button>
                </div>
              }
            </div>
            
            <div class="cart-summary">
              <div class="summary-row">
                <span>Subtotal:</span>
                <span>\${{ subtotal().toFixed(2) }}</span>
              </div>
              <div class="summary-row">
                <span>Tax (10%):</span>
                <span>\${{ tax().toFixed(2) }}</span>
              </div>
              <div class="summary-row total">
                <span>Total:</span>
                <span>\${{ total().toFixed(2) }}</span>
              </div>
              
              <button (click)="clearCart()" class="btn btn-clear">
                Clear Cart
              </button>
            </div>
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .cart-container {
      max-width: 1200px;
      margin: 30px auto;
      padding: 20px;
    }
    
    h1 {
      text-align: center;
      color: #333;
      margin-bottom: 30px;
    }
    
    .layout {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 30px;
    }
    
    .products-section, .cart-section {
      background: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    h2 {
      margin-top: 0;
      color: #555;
      border-bottom: 2px solid #007bff;
      padding-bottom: 10px;
    }
    
    .product-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
      gap: 20px;
      margin-top: 20px;
    }
    
    .product-card {
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 20px;
      text-align: center;
      transition: transform 0.2s;
    }
    
    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.15);
    }
    
    .product-card h3 {
      margin: 0 0 10px 0;
      color: #333;
      font-size: 18px;
    }
    
    .price {
      font-size: 24px;
      font-weight: bold;
      color: #28a745;
      margin: 10px 0;
    }
    
    .btn {
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s;
    }
    
    .btn-add {
      background: #007bff;
      color: white;
      width: 100%;
    }
    
    .btn-add:hover {
      background: #0056b3;
    }
    
    .empty-cart {
      text-align: center;
      color: #999;
      padding: 40px;
      font-size: 18px;
    }
    
    .cart-items {
      margin: 20px 0;
    }
    
    .cart-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px;
      border-bottom: 1px solid #eee;
    }
    
    .item-info {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    
    .item-name {
      font-weight: 600;
      color: #333;
    }
    
    .item-price {
      color: #28a745;
      font-weight: bold;
    }
    
    .btn-remove {
      padding: 6px 12px;
      background: #dc3545;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
    }
    
    .btn-remove:hover {
      background: #c82333;
    }
    
    .cart-summary {
      margin-top: 20px;
      padding-top: 20px;
      border-top: 2px solid #ddd;
    }
    
    .summary-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      font-size: 16px;
    }
    
    .summary-row.total {
      font-size: 20px;
      font-weight: bold;
      color: #007bff;
      border-top: 2px solid #007bff;
      padding-top: 15px;
      margin-top: 10px;
    }
    
    .btn-clear {
      width: 100%;
      margin-top: 20px;
      background: #6c757d;
      color: white;
      padding: 12px;
    }
    
    .btn-clear:hover {
      background: #5a6268;
    }
    
    @media (max-width: 768px) {
      .layout {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AppComponent {
  // Products signal
  products = signal<Product[]>([
    { id: 1, name: 'Laptop', price: 999.99 },
    { id: 2, name: 'Mouse', price: 29.99 },
    { id: 3, name: 'Keyboard', price: 79.99 },
    { id: 4, name: 'Monitor', price: 299.99 },
    { id: 5, name: 'Headphones', price: 149.99 },
    { id: 6, name: 'Webcam', price: 89.99 }
  ]);
  
  // Cart items signal
  cartItems = signal<Product[]>([]);
  
  // Computed signals for calculations
  subtotal = computed(() => {
    return this.cartItems().reduce((sum, item) => sum + item.price, 0);
  });
  
  tax = computed(() => {
    return this.subtotal() * 0.1;
  });
  
  total = computed(() => {
    return this.subtotal() + this.tax();
  });
  
  itemCount = computed(() => {
    return this.cartItems().length;
  });
  
  // Methods
  addToCart(product: Product) {
    this.cartItems.update(items => [...items, product]);
  }
  
  removeFromCart(productId: number) {
    this.cartItems.update(items => 
      items.filter(item => item.id !== productId)
    );
  }
  
  clearCart() {
    this.cartItems.set([]);
  }
}
```

### Key Concepts Explained

#### 1. Working with Arrays in Signals
```typescript
cartItems = signal<Product[]>([]);
```
- Signals can hold any type, including arrays
- Use TypeScript generics for type safety
- Initialize with an empty array

#### 2. Immutable Updates
```typescript
// ❌ Wrong - mutates the array
addToCart(product: Product) {
  this.cartItems().push(product);
}

// ✅ Correct - creates new array
addToCart(product: Product) {
  this.cartItems.update(items => [...items, product]);
}
```
- Always create a new array/object
- Use spread operator `[...items, newItem]`
- Use `filter()`, `map()`, etc. which return new arrays

#### 3. Chaining Computed Signals
```typescript
subtotal = computed(() => {
  return this.cartItems().reduce((sum, item) => sum + item.price, 0);
});

tax = computed(() => {
  return this.subtotal() * 0.1;  // Reads from another computed signal
});

total = computed(() => {
  return this.subtotal() + this.tax();  // Reads from two computed signals
});
```
- Computed signals can read other computed signals
- Creates a reactive dependency chain
- All signals update automatically when source changes

#### 4. Array Methods with Signals
```typescript
// reduce() for totals
subtotal = computed(() => {
  return this.cartItems().reduce((sum, item) => sum + item.price, 0);
});

// filter() for removal
removeFromCart(productId: number) {
  this.cartItems.update(items => 
    items.filter(item => item.id !== productId)
  );
}

// length for count
itemCount = computed(() => {
  return this.cartItems().length;
});
```

### Why This Pattern Works

1. **Single Source of Truth**: `cartItems` is the only mutable state
2. **Automatic Updates**: All computed values update when cart changes
3. **No Manual Subscriptions**: Angular handles reactivity
4. **Type Safety**: TypeScript catches errors at compile time
5. **Immutability**: Prevents bugs from accidental mutations

---

## Exercise 3 Solution: Todo App with Signals

### The Complete Code

```typescript
import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Priority = 'low' | 'medium' | 'high';
type Filter = 'all' | 'active' | 'completed';
type SortBy = 'date' | 'priority';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: number;
  priority: Priority;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="todo-container">
      <h1>✅ Todo App with Signals</h1>
      
      <!-- Add Todo Form -->
      <div class="add-todo">
        <input 
          [(ngModel)]="newTodoText"
          (keyup.enter)="addTodo()"
          placeholder="What needs to be done?"
          class="todo-input"
        />
        <select [(ngModel)]="newTodoPriority" class="priority-select">
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
        <button (click)="addTodo()" class="btn btn-add">Add</button>
      </div>
      
      <!-- Filters and Sort -->
      <div class="controls">
        <div class="filters">
          <button 
            (click)="setFilter('all')"
            [class.active]="filter() === 'all'"
            class="btn-filter"
          >
            All ({{ totalCount() }})
          </button>
          <button 
            (click)="setFilter('active')"
            [class.active]="filter() === 'active'"
            class="btn-filter"
          >
            Active ({{ activeCount() }})
          </button>
          <button 
            (click)="setFilter('completed')"
            [class.active]="filter() === 'completed'"
            class="btn-filter"
          >
            Completed ({{ completedCount() }})
          </button>
        </div>
        
        <div class="sort-controls">
          <label>Sort by:</label>
          <select [(ngModel)]="sortByValue" (change)="setSortBy($event)" class="sort-select">
            <option value="date">Date</option>
            <option value="priority">Priority</option>
          </select>
        </div>
      </div>
      
      <!-- Todo List -->
      @if (sortedTodos().length === 0) {
        <p class="empty-message">No todos to display</p>
      } @else {
        <div class="todo-list">
          @for (todo of sortedTodos(); track todo.id) {
            <div class="todo-item" [class.completed]="todo.completed">
              <input 
                type="checkbox"
                [checked]="todo.completed"
                (change)="toggleTodo(todo.id)"
                class="todo-checkbox"
              />
              <div class="todo-content">
                <span class="todo-text">{{ todo.text }}</span>
                <span class="todo-meta">
                  <span class="priority-badge" [class]="'priority-' + todo.priority">
                    {{ todo.priority }}
                  </span>
                  <span class="date">
                    {{ formatDate(todo.createdAt) }}
                  </span>
                </span>
              </div>
              <button (click)="deleteTodo(todo.id)" class="btn-delete">
                Delete
              </button>
            </div>
          }
        </div>
      }
      
      <!-- Actions -->
      @if (totalCount() > 0) {
        <div class="actions">
          <button (click)="toggleAll()" class="btn btn-secondary">
            {{ allCompleted() ? 'Mark All Incomplete' : 'Mark All Complete' }}
          </button>
          @if (completedCount() > 0) {
            <button (click)="clearCompleted()" class="btn btn-danger">
              Clear Completed ({{ completedCount() }})
            </button>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .todo-container {
      max-width: 800px;
      margin: 30px auto;
      padding: 20px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }
    
    h1 {
      text-align: center;
      color: #333;
      margin-bottom: 30px;
    }
    
    .add-todo {
      display: flex;
      gap: 10px;
      margin-bottom: 20px;
    }
    
    .todo-input {
      flex: 1;
      padding: 12px;
      border: 2px solid #ddd;
      border-radius: 4px;
      font-size: 16px;
    }
    
    .todo-input:focus {
      outline: none;
      border-color: #007bff;
    }
    
    .priority-select, .sort-select {
      padding: 12px;
      border: 2px solid #ddd;
      border-radius: 4px;
      font-size: 14px;
      cursor: pointer;
    }
    
    .btn {
      padding: 12px 24px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      font-weight: 600;
      transition: all 0.2s;
    }
    
    .btn-add {
      background: #007bff;
      color: white;
    }
    
    .btn-add:hover {
      background: #0056b3;
    }
    
    .controls {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding: 15px;
      background: #f8f9fa;
      border-radius: 4px;
    }
    
    .filters {
      display: flex;
      gap: 10px;
    }
    
    .btn-filter {
      padding: 8px 16px;
      border: 2px solid #ddd;
      background: white;
      border-radius: 4px;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.2s;
    }
    
    .btn-filter.active {
      background: #007bff;
      color: white;
      border-color: #007bff;
    }
    
    .sort-controls {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    
    .empty-message {
      text-align: center;
      color: #999;
      padding: 40px;
      font-size: 18px;
    }
    
    .todo-list {
      margin: 20px 0;
    }
    
    .todo-item {
      display: flex;
      align-items: center;
      gap: 15px;
      padding: 15px;
      border: 1px solid #ddd;
      border-radius: 4px;
      margin-bottom: 10px;
      transition: all 0.2s;
    }
    
    .todo-item:hover {
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }
    
    .todo-item.completed {
      opacity: 0.6;
      background: #f8f9fa;
    }
    
    .todo-item.completed .todo-text {
      text-decoration: line-through;
    }
    
    .todo-checkbox {
      width: 20px;
      height: 20px;
      cursor: pointer;
    }
    
    .todo-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .todo-text {
      font-size: 16px;
      color: #333;
    }
    
    .todo-meta {
      display: flex;
      gap: 15px;
      font-size: 12px;
    }
    
    .priority-badge {
      padding: 4px 8px;
      border-radius: 12px;
      font-weight: 600;
      text-transform: uppercase;
    }
    
    .priority-low {
      background: #d1ecf1;
      color: #0c5460;
    }
    
    .priority-medium {
      background: #fff3cd;
      color: #856404;
    }
    
    .priority-high {
      background: #f8d7da;
      color: #721c24;
    }
    
    .date {
      color: #999;
    }
    
    .btn-delete {
      padding: 8px 16px;
      background: #dc3545;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
    }
    
    .btn-delete:hover {
      background: #c82333;
    }
    
    .actions {
      display: flex;
      gap: 15px;
      margin-top: 20px;
      padding-top: 20px;
      border-top: 2px solid #ddd;
    }
    
    .btn-secondary {
      flex: 1;
      background: #6c757d;
      color: white;
    }
    
    .btn-secondary:hover {
      background: #5a6268;
    }
    
    .btn-danger {
      flex: 1;
      background: #dc3545;
      color: white;
    }
    
    .btn-danger:hover {
      background: #c82333;
    }
  `]
})
export class AppComponent {
  // Form inputs
  newTodoText = '';
  newTodoPriority: Priority = 'medium';
  sortByValue: SortBy = 'date';
  
  // State signals
  todos = signal<Todo[]>([]);
  filter = signal<Filter>('all');
  sortBy = signal<SortBy>('date');
  
  // Computed signals for filtering
  filteredTodos = computed(() => {
    const todos = this.todos();
    const currentFilter = this.filter();
    
    if (currentFilter === 'active') {
      return todos.filter(t => !t.completed);
    }
    if (currentFilter === 'completed') {
      return todos.filter(t => t.completed);
    }
    return todos;
  });
  
  // Computed signal for sorting
  sortedTodos = computed(() => {
    const todos = [...this.filteredTodos()];
    const sort = this.sortBy();
    
    if (sort === 'priority') {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      return todos.sort((a, b) => 
        priorityOrder[a.priority] - priorityOrder[b.priority]
      );
    }
    
    // Sort by date (newest first)
    return todos.sort((a, b) => b.createdAt - a.createdAt);
  });
  
  // Computed signals for statistics
  totalCount = computed(() => this.todos().length);
  activeCount = computed(() => this.todos().filter(t => !t.completed).length);
  completedCount = computed(() => this.todos().filter(t => t.completed).length);
  allCompleted = computed(() => 
    this.todos().length > 0 && this.todos().every(t => t.completed)
  );
  
  constructor() {
    // Load todos from localStorage on init
    this.loadFromStorage();
    
    // Save to localStorage whenever todos change
    effect(() => {
      const todos = this.todos();
      localStorage.setItem('todos', JSON.stringify(todos));
    });
  }
  
  // Methods
  addTodo() {
    const text = this.newTodoText.trim();
    if (!text) return;
    
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: Date.now(),
      priority: this.newTodoPriority
    };
    
    this.todos.update(todos => [...todos, newTodo]);
    this.newTodoText = '';
  }
  
  toggleTodo(id: number) {
    this.todos.update(todos =>
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }
  
  deleteTodo(id: number) {
    this.todos.update(todos => todos.filter(t => t.id !== id));
  }
  
  setFilter(filter: Filter) {
    this.filter.set(filter);
  }
  
  setSortBy(event: Event) {
    const value = (event.target as HTMLSelectElement).value as SortBy;
    this.sortBy.set(value);
  }
  
  clearCompleted() {
    this.todos.update(todos => todos.filter(t => !t.completed));
  }
  
  toggleAll() {
    const allDone = this.allCompleted();
    this.todos.update(todos =>
      todos.map(todo => ({ ...todo, completed: !allDone }))
    );
  }
  
  formatDate(timestamp: number): string {
    const date = new Date(timestamp);
    return date.toLocaleDateString();
  }
  
  private loadFromStorage() {
    const stored = localStorage.getItem('todos');
    if (stored) {
      try {
        const todos = JSON.parse(stored);
        this.todos.set(todos);
      } catch (e) {
        console.error('Failed to load todos from storage', e);
      }
    }
  }
}
```

### Key Concepts Explained

#### 1. Complex State Management
```typescript
todos = signal<Todo[]>([]);
filter = signal<Filter>('all');
sortBy = signal<SortBy>('date');
```
- Multiple signals for different aspects of state
- Each signal manages one concern
- Signals work together through computed signals

#### 2. Multi-Step Computed Signals
```typescript
// Step 1: Filter
filteredTodos = computed(() => {
  const todos = this.todos();
  const currentFilter = this.filter();
  // filtering logic
});

// Step 2: Sort (depends on filteredTodos)
sortedTodos = computed(() => {
  const todos = [...this.filteredTodos()];
  const sort = this.sortBy();
  // sorting logic
});
```
- Computed signals can depend on other computed signals
- Creates a reactive pipeline
- Each step only recalculates when its dependencies change

#### 3. Using Effects for Side Effects
```typescript
constructor() {
  effect(() => {
    const todos = this.todos();
    localStorage.setItem('todos', JSON.stringify(todos));
  });
}
```
- Effects run when their dependencies change
- Perfect for side effects like localStorage, logging, analytics
- Automatically tracks dependencies (todos signal)
- Runs in constructor or ngOnInit

#### 4. Immutable Array Updates
```typescript
// Adding
this.todos.update(todos => [...todos, newTodo]);

// Updating
this.todos.update(todos =>
  todos.map(todo =>
    todo.id === id ? { ...todo, completed: !todo.completed } : todo
  )
);

// Removing
this.todos.update(todos => todos.filter(t => t.id !== id));
```
- Always create new arrays/objects
- Use spread operator, map, filter
- Never mutate directly

#### 5. TypeScript Types for Safety
```typescript
type Priority = 'low' | 'medium' | 'high';
type Filter = 'all' | 'active' | 'completed';
type SortBy = 'date' | 'priority';

interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: number;
  priority: Priority;
}
```
- Union types for limited options
- Interfaces for complex objects
- Full type safety throughout

### Common Patterns

#### Pattern 1: Filter + Sort Pipeline
```typescript
// Raw data
todos = signal<Todo[]>([]);

// Step 1: Filter
filtered = computed(() => /* filter logic */);

// Step 2: Sort
sorted = computed(() => /* sort filtered */);

// Use sorted in template
```

#### Pattern 2: Statistics from Same Source
```typescript
todos = signal<Todo[]>([]);

total = computed(() => this.todos().length);
active = computed(() => this.todos().filter(t => !t.completed).length);
completed = computed(() => this.todos().filter(t => t.completed).length);
```

#### Pattern 3: Effect for Persistence
```typescript
constructor() {
  // Load on init
  this.loadFromStorage();
  
  // Save on change
  effect(() => {
    const data = this.mySignal();
    localStorage.setItem('key', JSON.stringify(data));
  });
}
```

### Performance Considerations

1. **Computed Signals are Memoized**
   - Only recalculate when dependencies change
   - Multiple reads return cached value
   - Very efficient

2. **Effects Run Asynchronously**
   - Don't block the UI
   - Batched with other updates
   - Run after rendering

3. **Immutable Updates**
   - Might seem expensive (copying arrays)
   - Actually very fast for small/medium data
   - Enables change detection optimizations

### When to Use What

**Use `signal()` when:**
- You have mutable state
- Users can change the value
- It's a source of truth

**Use `computed()` when:**
- Value derives from other signals
- Value is read-only
- You want automatic updates

**Use `effect()` when:**
- You need side effects (localStorage, API calls, logging)
- You need to react to changes
- You're NOT deriving a value (use computed for that)

---

## Summary

### Exercise 1: Counter App
- Basic signal creation and updates
- Simple computed signals
- Template integration

### Exercise 2: Shopping Cart
- Working with arrays in signals
- Chaining computed signals
- Immutable updates
- Real-world calculations

### Exercise 3: Todo App
- Complex state management
- Multi-step computed pipelines
- Effects for persistence
- Full CRUD operations
- Filtering and sorting

### Key Takeaways

1. **Signals are reactive primitives** - They notify Angular of changes
2. **Computed signals derive values** - Automatically update when dependencies change
3. **Effects handle side effects** - Run when dependencies change
4. **Immutability is key** - Always create new arrays/objects
5. **Type safety matters** - Use TypeScript for better DX

### Best Practices

✅ **DO**:
- Use `update()` when new value depends on old value
- Create new arrays/objects for updates
- Use computed for derived values
- Use effects for side effects
- Keep signals focused (single responsibility)

❌ **DON'T**:
- Mutate signal values directly
- Forget `()` when reading signals
- Use effects when computed would work
- Create signals in methods/loops
- Try to set computed signals

---

## Next Steps

1. **Practice**: Build your own apps with Signals
2. **Experiment**: Try different patterns
3. **Optimize**: Profile and improve performance
4. **Learn More**: Explore advanced Signal patterns

### Additional Challenges

1. **Add Categories**: Group todos by category
2. **Add Search**: Filter todos by text search
3. **Add Drag & Drop**: Reorder todos
4. **Add Undo/Redo**: Implement history
5. **Add Sync**: Sync with backend API

---

**Congratulations!** You've completed Day 2 exercises and learned the fundamentals of Signals and reactivity in Angular 21! 🎉

**Ready for Day 3?** We'll dive deeper into component communication and advanced patterns.

