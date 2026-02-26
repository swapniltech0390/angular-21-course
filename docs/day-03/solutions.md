# Day 3: Exercise Solutions - Component Communication ✅

## Exercise 1: Product Card with Events

### Complete Solution

```typescript
// product-card.component.ts
import { Component, input, output } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

@Component({
  selector: 'app-product-card',
  standalone: true,
  template: `
    <div class="card">
      <img [src]="product().image" [alt]="product().name">
      <h3>{{ product().name }}</h3>
      <p class="price">\${{ product().price.toFixed(2) }}</p>
      <div class="actions">
        <button (click)="addToCart.emit(product())" class="btn-primary">
          Add to Cart
        </button>
        <button (click)="viewDetails.emit(product())" class="btn-secondary">
          View Details
        </button>
      </div>
    </div>
  `,
  styles: [`
    .card {
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 16px;
      text-align: center;
    }
    img {
      width: 100%;
      height: 200px;
      object-fit: cover;
      border-radius: 4px;
    }
    .price {
      font-size: 24px;
      font-weight: bold;
      color: #28a745;
      margin: 10px 0;
    }
    .actions {
      display: flex;
      gap: 10px;
    }
    button {
      flex: 1;
      padding: 10px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    .btn-primary {
      background: #007bff;
      color: white;
    }
    .btn-secondary {
      background: #6c757d;
      color: white;
    }
  `]
})
export class ProductCardComponent {
  product = input.required<Product>();
  addToCart = output<Product>();
  viewDetails = output<Product>();
}

// parent.component.ts
@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [ProductCardComponent],
  template: `
    <app-product-card
      [product]="product"
      (addToCart)="onAddToCart($event)"
      (viewDetails)="onViewDetails($event)"
    />
  `
})
export class ParentComponent {
  product = {
    id: 1,
    name: 'Laptop',
    price: 999.99,
    image: 'laptop.jpg'
  };
  
  onAddToCart(product: Product) {
    console.log('Added to cart:', product);
  }
  
  onViewDetails(product: Product) {
    console.log('View details:', product);
  }
}
```

### Key Concepts
- **input()** - Signal-based input for product data
- **output()** - Type-safe event emitters
- **Event handling** - Parent responds to child events

---

## Exercise 2: Parent-Child Counter

### Complete Solution

```typescript
// counter-display.component.ts
@Component({
  selector: 'app-counter-display',
  standalone: true,
  template: `
    <div class="display">
      <h3>{{ format() }}</h3>
      <p class="count">{{ count() }}</p>
    </div>
  `,
  styles: [`
    .display {
      padding: 20px;
      border: 2px solid #007bff;
      border-radius: 8px;
      text-align: center;
    }
    .count {
      font-size: 48px;
      font-weight: bold;
      color: #007bff;
    }
  `]
})
export class CounterDisplayComponent {
  count = input.required<number>();
  format = input<string>('number');
  
  displayValue = computed(() => {
    const value = this.count();
    const fmt = this.format();
    
    switch (fmt) {
      case 'words': return this.toWords(value);
      case 'roman': return this.toRoman(value);
      default: return value.toString();
    }
  });
  
  private toWords(n: number): string {
    const words = ['zero', 'one', 'two', 'three', 'four', 'five'];
    return words[n] || n.toString();
  }
  
  private toRoman(n: number): string {
    const romans = ['', 'I', 'II', 'III', 'IV', 'V'];
    return romans[n] || n.toString();
  }
}

// counter-controls.component.ts
@Component({
  selector: 'app-counter-controls',
  standalone: true,
  template: `
    <div class="controls">
      <button (click)="decrement.emit()">-</button>
      <button (click)="reset.emit()">Reset</button>
      <button (click)="increment.emit()">+</button>
    </div>
  `,
  styles: [`
    .controls {
      display: flex;
      gap: 10px;
      justify-content: center;
    }
    button {
      padding: 10px 20px;
      font-size: 18px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      background: #007bff;
      color: white;
    }
  `]
})
export class CounterControlsComponent {
  increment = output<void>();
  decrement = output<void>();
  reset = output<void>();
}

// parent.component.ts
@Component({
  selector: 'app-parent',
  standalone: true,
  imports: [CounterDisplayComponent, CounterControlsComponent],
  template: `
    <div class="container">
      <h1>Counter System</h1>
      
      <div class="displays">
        <app-counter-display [count]="count()" format="number" />
        <app-counter-display [count]="count()" format="words" />
        <app-counter-display [count]="count()" format="roman" />
      </div>
      
      <app-counter-controls
        (increment)="count.update(n => n + 1)"
        (decrement)="count.update(n => n - 1)"
        (reset)="count.set(0)"
      />
    </div>
  `
})
export class ParentComponent {
  count = signal(0);
}
```

### Key Concepts
- **Multiple children** - Same parent state, different displays
- **Signal inputs** - Reactive data flow
- **Computed values** - Format transformations
- **Event bubbling** - Child events to parent

---

## Exercise 3: Dashboard with Shared State

### Complete Solution

```typescript
// cart.service.ts
@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<Product[]>([]);
  
  readonly items$ = this.items.asReadonly();
  readonly total = computed(() =>
    this.items().reduce((sum, item) => sum + item.price, 0)
  );
  readonly count = computed(() => this.items().length);
  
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

// product-list.component.ts
@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="product-list">
      <h2>Products</h2>
      @for (product of products; track product.id) {
        <div class="product">
          <h3>{{ product.name }}</h3>
          <p>\${{ product.price }}</p>
          <button (click)="cart.addItem(product)">Add to Cart</button>
        </div>
      }
    </div>
  `
})
export class ProductListComponent {
  cart = inject(CartService);
  
  products = [
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Mouse', price: 29 },
    { id: 3, name: 'Keyboard', price: 79 }
  ];
}

// cart-summary.component.ts
@Component({
  selector: 'app-cart-summary',
  standalone: true,
  template: `
    <div class="summary">
      <h2>Cart ({{ cart.count() }} items)</h2>
      <p>Total: \${{ cart.total().toFixed(2) }}</p>
      @if (cart.count() > 0) {
        <button (click)="cart.clear()">Clear Cart</button>
      }
    </div>
  `
})
export class CartSummaryComponent {
  cart = inject(CartService);
}

// cart-items.component.ts
@Component({
  selector: 'app-cart-items',
  standalone: true,
  template: `
    <div class="cart-items">
      <h2>Cart Items</h2>
      @for (item of cart.items$(); track item.id) {
        <div class="item">
          <span>{{ item.name }}</span>
          <span>\${{ item.price }}</span>
          <button (click)="cart.removeItem(item.id)">Remove</button>
        </div>
      } @empty {
        <p>Cart is empty</p>
      }
    </div>
  `
})
export class CartItemsComponent {
  cart = inject(CartService);
}

// dashboard.component.ts
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ProductListComponent, CartSummaryComponent, CartItemsComponent],
  template: `
    <div class="dashboard">
      <app-product-list />
      <div class="cart-section">
        <app-cart-summary />
        <app-cart-items />
      </div>
    </div>
  `
})
export class DashboardComponent {}
```

### Key Concepts
- **Shared service** - Single source of truth
- **Signal state** - Reactive updates
- **Multiple consumers** - All components stay in sync
- **Computed values** - Automatic calculations
- **Service injection** - Dependency injection

---

## Summary

All three exercises demonstrate:
- Component communication patterns
- Signal-based inputs and outputs
- Shared state management
- Event handling
- Reactive data flow

