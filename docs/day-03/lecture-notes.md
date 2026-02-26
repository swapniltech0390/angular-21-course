# Day 3: Lecture Notes - Components Deep Dive & Communication

## Introduction

Welcome to Day 3! You've learned about components and Signals. Now let's explore how components communicate and work together to build complex applications.

## Component Communication Overview

### Why Component Communication Matters

Real applications aren't single components - they're trees of components working together:

```
AppComponent
├── HeaderComponent
│   ├── LogoComponent
│   └── NavigationComponent
├── MainComponent
│   ├── SidebarComponent
│   └── ContentComponent
│       ├── ProductListComponent
│       │   └── ProductCardComponent (×N)
│       └── CartComponent
└── FooterComponent
```

Components need to:
- Share data
- Notify each other of events
- Coordinate behavior
- Maintain consistency

### Communication Patterns

1. **Parent → Child**: Input properties
2. **Child → Parent**: Output events
3. **Sibling → Sibling**: Through parent or service
4. **Any → Any**: Shared service

---

## Input Properties: Parent → Child

### Traditional @Input()

```typescript
// Child Component
@Component({
  selector: 'app-user-card',
  template: `
    <div class="card">
      <h3>{{ userName }}</h3>
      <p>{{ userEmail }}</p>
    </div>
  `
})
export class UserCardComponent {
  @Input() userName = '';
  @Input() userEmail = '';
}

// Parent Component
@Component({
  selector: 'app-parent',
  template: `
    <app-user-card 
      [userName]="'John Doe'" 
      [userEmail]="'john@example.com'"
    />
  `
})
export class ParentComponent {}
```

### Input with Objects

```typescript
interface User {
  id: number;
  name: string;
  email: string;
}

@Component({
  selector: 'app-user-card',
  template: `
    <div class="card">
      <h3>{{ user.name }}</h3>
      <p>{{ user.email }}</p>
    </div>
  `
})
export class UserCardComponent {
  @Input() user!: User;
}

// Parent
@Component({
  template: `
    <app-user-card [user]="currentUser" />
  `
})
export class ParentComponent {
  currentUser: User = {
    id: 1,
    name: 'John Doe',
    email: 'john@example.com'
  };
}
```

### Required Inputs

```typescript
@Component({
  selector: 'app-user-card'
})
export class UserCardComponent {
  @Input({ required: true }) user!: User;
  @Input() showEmail = true; // Optional with default
}
```

### Input Transforms

```typescript
@Component({
  selector: 'app-counter'
})
export class CounterComponent {
  @Input({ transform: booleanAttribute }) disabled = false;
  @Input({ transform: numberAttribute }) count = 0;
}

// Usage
<app-counter disabled count="5" />
// disabled becomes boolean true
// count becomes number 5
```

---

## Signal Inputs (Angular 21)

### The New Way: input()

```typescript
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-user-card',
  template: `
    <div class="card">
      <h3>{{ user().name }}</h3>
      <p>{{ user().email }}</p>
    </div>
  `
})
export class UserCardComponent {
  // Signal input - reactive!
  user = input.required<User>();
  showEmail = input(true); // Optional with default
}
```

### Benefits of Signal Inputs

1. **Reactive**: Automatically tracked
2. **Type-safe**: Full TypeScript support
3. **Computed-friendly**: Use in computed signals
4. **Simpler**: No decorators needed

```typescript
@Component({
  selector: 'app-user-card'
})
export class UserCardComponent {
  user = input.required<User>();
  
  // Computed from input!
  displayName = computed(() => {
    const user = this.user();
    return `${user.name} (${user.email})`;
  });
  
  isAdmin = computed(() => {
    return this.user().role === 'admin';
  });
}
```

### Input Validation

```typescript
@Component({
  selector: 'app-age-display'
})
export class AgeDisplayComponent {
  age = input.required<number>({
    transform: (value: number) => {
      if (value < 0) return 0;
      if (value > 150) return 150;
      return value;
    }
  });
}
```

---

## Output Events: Child → Parent

### Traditional @Output()

```typescript
// Child Component
@Component({
  selector: 'app-counter',
  template: `
    <button (click)="onIncrement()">+1</button>
    <button (click)="onDecrement()">-1</button>
  `
})
export class CounterComponent {
  @Output() increment = new EventEmitter<void>();
  @Output() decrement = new EventEmitter<void>();
  
  onIncrement() {
    this.increment.emit();
  }
  
  onDecrement() {
    this.decrement.emit();
  }
}

// Parent Component
@Component({
  template: `
    <p>Count: {{ count() }}</p>
    <app-counter 
      (increment)="count.update(n => n + 1)"
      (decrement)="count.update(n => n - 1)"
    />
  `
})
export class ParentComponent {
  count = signal(0);
}
```

### Emitting Data

```typescript
// Child
@Component({
  selector: 'app-product-card',
  template: `
    <button (click)="addToCart()">Add to Cart</button>
  `
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Output() productAdded = new EventEmitter<Product>();
  
  addToCart() {
    this.productAdded.emit(this.product);
  }
}

// Parent
@Component({
  template: `
    <app-product-card 
      [product]="product"
      (productAdded)="onProductAdded($event)"
    />
  `
})
export class ParentComponent {
  onProductAdded(product: Product) {
    console.log('Added:', product);
    this.cart.update(items => [...items, product]);
  }
}
```

---

## Signal Outputs (Angular 21)

### The New Way: output()

```typescript
import { Component, output } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <button (click)="increment.emit()">+1</button>
  `
})
export class CounterComponent {
  increment = output<void>();
  decrement = output<void>();
}

// Parent
@Component({
  template: `
    <app-counter 
      (increment)="count.update(n => n + 1)"
    />
  `
})
export class ParentComponent {
  count = signal(0);
}
```

### Typed Outputs

```typescript
@Component({
  selector: 'app-search'
})
export class SearchComponent {
  search = output<string>();
  
  onSearch(query: string) {
    this.search.emit(query);
  }
}
```

---

## Component Queries

### ViewChild - Query Child Components

```typescript
@Component({
  selector: 'app-parent',
  template: `
    <app-child #childRef />
    <button (click)="callChildMethod()">Call Child</button>
  `
})
export class ParentComponent {
  @ViewChild('childRef') child!: ChildComponent;
  
  callChildMethod() {
    this.child.someMethod();
  }
}
```

### ViewChild with Signals

```typescript
@Component({
  selector: 'app-parent'
})
export class ParentComponent {
  child = viewChild<ChildComponent>('childRef');
  
  callChildMethod() {
    const childComponent = this.child();
    if (childComponent) {
      childComponent.someMethod();
    }
  }
}
```

### ViewChildren - Query Multiple

```typescript
@Component({
  selector: 'app-parent',
  template: `
    <app-item *ngFor="let item of items" />
  `
})
export class ParentComponent {
  @ViewChildren(ItemComponent) 
  items!: QueryList<ItemComponent>;
  
  ngAfterViewInit() {
    console.log('Total items:', this.items.length);
    this.items.forEach(item => item.highlight());
  }
}
```

### ContentChild - Query Projected Content

```typescript
// Container Component
@Component({
  selector: 'app-card',
  template: `
    <div class="card">
      <ng-content select="[header]"></ng-content>
      <ng-content></ng-content>
    </div>
  `
})
export class CardComponent {
  @ContentChild('header') header!: ElementRef;
  
  ngAfterContentInit() {
    console.log('Header:', this.header);
  }
}

// Usage
<app-card>
  <h2 #header header>Title</h2>
  <p>Content here</p>
</app-card>
```

---

## Lifecycle Hooks

### Component Lifecycle

```typescript
@Component({
  selector: 'app-lifecycle'
})
export class LifecycleComponent implements 
  OnInit, 
  OnChanges, 
  AfterViewInit, 
  OnDestroy {
  
  constructor() {
    console.log('1. Constructor');
  }
  
  ngOnChanges(changes: SimpleChanges) {
    console.log('2. OnChanges', changes);
  }
  
  ngOnInit() {
    console.log('3. OnInit');
  }
  
  ngAfterViewInit() {
    console.log('4. AfterViewInit');
  }
  
  ngOnDestroy() {
    console.log('5. OnDestroy');
  }
}
```

### Lifecycle Order

1. **constructor** - Component created
2. **ngOnChanges** - Input properties changed
3. **ngOnInit** - Component initialized
4. **ngAfterViewInit** - View initialized
5. **ngOnDestroy** - Component destroyed

### Common Use Cases

```typescript
@Component({
  selector: 'app-data-loader'
})
export class DataLoaderComponent implements OnInit, OnDestroy {
  data = signal<any[]>([]);
  private subscription?: Subscription;
  
  ngOnInit() {
    // Load data when component initializes
    this.subscription = this.dataService.getData()
      .subscribe(data => this.data.set(data));
  }
  
  ngOnDestroy() {
    // Cleanup when component is destroyed
    this.subscription?.unsubscribe();
  }
}
```

---

## Real-World Patterns

### Pattern 1: Smart vs Presentational Components

**Smart Component** (Container):
```typescript
@Component({
  selector: 'app-user-list-container',
  template: `
    <app-user-list 
      [users]="users()"
      [loading]="loading()"
      (userSelected)="onUserSelected($event)"
    />
  `
})
export class UserListContainerComponent {
  users = signal<User[]>([]);
  loading = signal(true);
  
  constructor(private userService: UserService) {
    this.loadUsers();
  }
  
  loadUsers() {
    this.userService.getUsers().subscribe(users => {
      this.users.set(users);
      this.loading.set(false);
    });
  }
  
  onUserSelected(user: User) {
    this.router.navigate(['/users', user.id]);
  }
}
```

**Presentational Component**:
```typescript
@Component({
  selector: 'app-user-list',
  template: `
    @if (loading) {
      <p>Loading...</p>
    } @else {
      @for (user of users; track user.id) {
        <app-user-card 
          [user]="user"
          (click)="userSelected.emit(user)"
        />
      }
    }
  `
})
export class UserListComponent {
  @Input() users: User[] = [];
  @Input() loading = false;
  @Output() userSelected = new EventEmitter<User>();
}
```

### Pattern 2: Shared State via Service

```typescript
@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<Product[]>([]);
  
  readonly items$ = this.items.asReadonly();
  readonly total = computed(() => 
    this.items().reduce((sum, item) => sum + item.price, 0)
  );
  
  addItem(product: Product) {
    this.items.update(items => [...items, product]);
  }
  
  removeItem(productId: number) {
    this.items.update(items => 
      items.filter(item => item.id !== productId)
    );
  }
}

// Component A
@Component({
  selector: 'app-product-list'
})
export class ProductListComponent {
  constructor(private cart: CartService) {}
  
  addToCart(product: Product) {
    this.cart.addItem(product);
  }
}

// Component B
@Component({
  selector: 'app-cart-summary',
  template: `
    <p>Items: {{ cart.items$().length }}</p>
    <p>Total: ${{ cart.total() }}</p>
  `
})
export class CartSummaryComponent {
  constructor(public cart: CartService) {}
}
```

### Pattern 3: Two-Way Binding

```typescript
// Child Component
@Component({
  selector: 'app-counter',
  template: `
    <button (click)="decrement()">-</button>
    <span>{{ value }}</span>
    <button (click)="increment()">+</button>
  `
})
export class CounterComponent {
  @Input() value = 0;
  @Output() valueChange = new EventEmitter<number>();
  
  increment() {
    this.value++;
    this.valueChange.emit(this.value);
  }
  
  decrement() {
    this.value--;
    this.valueChange.emit(this.value);
  }
}

// Parent - Two-way binding with [(value)]
@Component({
  template: `
    <app-counter [(value)]="count" />
    <p>Count in parent: {{ count }}</p>
  `
})
export class ParentComponent {
  count = 0;
}
```

---

## Best Practices

### 1. Keep Components Focused

```typescript
// ❌ Bad - doing too much
@Component({
  selector: 'app-user-dashboard'
})
export class UserDashboardComponent {
  // Handles users, products, orders, analytics...
}

// ✅ Good - focused responsibility
@Component({
  selector: 'app-user-profile'
})
export class UserProfileComponent {
  // Only handles user profile display
}
```

### 2. Use Signals for Reactive State

```typescript
// ✅ Good
@Component({
  selector: 'app-counter'
})
export class CounterComponent {
  count = signal(0);
  double = computed(() => this.count() * 2);
}
```

### 3. Immutable Inputs

```typescript
// ❌ Bad - mutating input
@Component({
  selector: 'app-list'
})
export class ListComponent {
  @Input() items: Item[] = [];
  
  addItem(item: Item) {
    this.items.push(item); // Mutates parent's array!
  }
}

// ✅ Good - emit event
@Component({
  selector: 'app-list'
})
export class ListComponent {
  @Input() items: Item[] = [];
  @Output() itemAdded = new EventEmitter<Item>();
  
  addItem(item: Item) {
    this.itemAdded.emit(item); // Let parent handle it
  }
}
```

### 4. Type-Safe Communication

```typescript
// ✅ Good - strongly typed
interface ProductAddedEvent {
  product: Product;
  quantity: number;
  timestamp: Date;
}

@Component({
  selector: 'app-product-card'
})
export class ProductCardComponent {
  @Output() productAdded = new EventEmitter<ProductAddedEvent>();
  
  addToCart() {
    this.productAdded.emit({
      product: this.product,
      quantity: 1,
      timestamp: new Date()
    });
  }
}
```

### 5. Cleanup in OnDestroy

```typescript
@Component({
  selector: 'app-timer'
})
export class TimerComponent implements OnDestroy {
  private intervalId?: number;
  
  ngOnInit() {
    this.intervalId = setInterval(() => {
      console.log('Tick');
    }, 1000);
  }
  
  ngOnDestroy() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }
}
```

---

## Common Patterns

### Loading States

```typescript
@Component({
  selector: 'app-data-view'
})
export class DataViewComponent {
  data = signal<Data | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);
  
  async loadData() {
    this.loading.set(true);
    this.error.set(null);
    
    try {
      const data = await this.api.getData();
      this.data.set(data);
    } catch (err) {
      this.error.set('Failed to load data');
    } finally {
      this.loading.set(false);
    }
  }
}
```

### Conditional Rendering

```typescript
@Component({
  template: `
    @if (loading()) {
      <app-spinner />
    } @else if (error()) {
      <app-error [message]="error()" />
    } @else if (data()) {
      <app-data-display [data]="data()" />
    } @else {
      <p>No data</p>
    }
  `
})
export class DataViewComponent {
  loading = signal(true);
  error = signal<string | null>(null);
  data = signal<Data | null>(null);
}
```

---

## Summary

### Key Takeaways

1. **Input/Output** - Primary communication pattern
2. **Signal Inputs** - Modern, reactive approach
3. **ViewChild/ContentChild** - Query child components
4. **Lifecycle Hooks** - React to component lifecycle
5. **Services** - Share state across components

### Communication Patterns

- **Parent → Child**: `@Input()` or `input()`
- **Child → Parent**: `@Output()` or `output()`
- **Any → Any**: Shared service with Signals

### Best Practices

- Keep components focused
- Use Signals for reactivity
- Never mutate inputs
- Type-safe communication
- Clean up in OnDestroy

---

**Next**: Practice with exercises to master component communication!

