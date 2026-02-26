# Day 1: Exercise Solutions

## Exercise 1: TypeScript Basics

### Solution Location
`apps/day-01-exercise-01-solution/`

### Key Code

```typescript
interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  publishedDate: Date;
  tags: string[];
  isPublished: boolean;
}

let postIdCounter = 1;

function createBlogPost(
  title: string,
  content: string,
  author: string
): BlogPost {
  return {
    id: postIdCounter++,
    title,
    content,
    author,
    publishedDate: new Date(),
    tags: [],
    isPublished: false
  };
}

function publishPost(post: BlogPost): BlogPost {
  return {
    ...post,
    isPublished: true
  };
}
```

### Explanation

1. **Interface Definition**: Clear contract for BlogPost structure
2. **Type Safety**: All parameters and returns are typed
3. **Default Values**: isPublished defaults to false
4. **Immutability**: publishPost returns new object

### Key Concepts
- Interface with optional properties
- Function typing
- Spread operator for immutability

---

## Exercise 2: Product Card Component

### Solution Location
`apps/day-01-exercise-02-solution/`

### Key Code

```typescript
interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  inStock: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CurrencyPipe],
  template: `
    <div class="product-card">
      <h2>{{ product.name }}</h2>
      <p class="price">{{ product.price | currency }}</p>
      <p>{{ product.description }}</p>
      
      @if (product.inStock) {
        <span class="in-stock">In Stock</span>
      } @else {
        <span class="out-of-stock">Out of Stock</span>
      }
      
      <button 
        (click)="addToCart()" 
        [disabled]="!product.inStock">
        Add to Cart
      </button>
    </div>
  `
})
export class AppComponent {
  product: Product = {
    id: 1,
    name: 'Wireless Headphones',
    price: 79.99,
    description: 'High-quality wireless headphones',
    inStock: true
  };

  addToCart(): void {
    console.log(`Adding: ${this.product.name}`);
  }
}
```

### Explanation

1. **Interface**: Defines Product structure
2. **CurrencyPipe**: Formats price
3. **@if Directive**: Conditional rendering (Angular 21)
4. **Property Binding**: Disables button when out of stock
5. **Event Binding**: Handles button click

### Key Concepts
- Component structure
- Data binding
- Conditional rendering
- Pipes

---

## Exercise 3: Interactive Counter

### Solution Location
`apps/day-01-exercise-03-solution/`

### Key Code

```typescript
@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <div class="counter">
      <div class="count-display" [class]="getCountClass()">
        {{ count }}
      </div>
      
      @if (count === 0) {
        <p class="warning">Minimum reached!</p>
      }
      @if (count === 100) {
        <p class="warning">Maximum reached!</p>
      }
      
      <div class="buttons">
        <button (click)="decrement()" [disabled]="count === 0">
          -1
        </button>
        <button (click)="increment()" [disabled]="count === 100">
          +1
        </button>
        <button (click)="incrementByFive()" [disabled]="count > 95">
          +5
        </button>
        <button (click)="reset()">Reset</button>
      </div>
    </div>
  `
})
export class AppComponent {
  count = 0;

  increment(): void {
    if (this.count < 100) {
      this.count++;
    }
  }

  decrement(): void {
    if (this.count > 0) {
      this.count--;
    }
  }

  reset(): void {
    this.count = 0;
  }

  incrementByFive(): void {
    this.count = Math.min(this.count + 5, 100);
  }

  getCountClass(): string {
    if (this.count <= 33) return 'count-low';
    if (this.count <= 66) return 'count-medium';
    return 'count-high';
  }
}
```

### Explanation

1. **State Management**: Single count property
2. **Validation**: Boundary checks in methods
3. **Dynamic Classes**: getCountClass() for styling
4. **Disabled States**: Buttons disabled at limits
5. **Conditional Rendering**: Warnings at boundaries

### Key Concepts
- Component state
- Validation logic
- Dynamic styling
- User feedback

---

## Common Mistakes

### Mistake 1: Forgetting standalone: true
```typescript
// ❌ Wrong
@Component({
  selector: 'app-my'
})

// ✅ Correct
@Component({
  selector: 'app-my',
  standalone: true
})
```

### Mistake 2: Not typing variables
```typescript
// ❌ Wrong
let count = 0;

// ✅ Correct
let count: number = 0;
```

### Mistake 3: Using old syntax
```typescript
// ❌ Wrong
<div *ngIf="condition">

// ✅ Correct
@if (condition) {
  <div></div>
}
```

---

## Testing Your Solutions

```bash
# Run starter
nx serve day-01-exercise-01

# Run solution
nx serve day-01-exercise-01-solution

# Run tests
nx test day-01-exercise-01
```

---

**Great job!** Move on to Day 2: Signals & Reactivity
