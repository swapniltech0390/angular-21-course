# Day 2: Video Scripts - Signals & Reactivity

Complete scripts for all three video lectures.

---

## Video 1: Main Lecture - Introduction to Signals
**Duration**: 40 minutes  
**Format**: Presentation + Code Examples

### [00:00 - 02:00] Introduction

**[SCREEN: Title slide "Angular 21 - Signals & Reactivity"]**

Hey everyone, welcome to Day 2 of our Angular 21 course! Today we're diving into one of the most exciting features in modern Angular: Signals.

If you completed Day 1, you learned about components, data binding, and the basics of Angular. Today, we're going to level up and learn about Angular's modern reactivity system.

**[SCREEN: Agenda slide]**

Here's what we'll cover:
- What Signals are and why they matter
- How to create and use signals
- Computed signals for derived values
- Effects for side effects
- Real-world examples

By the end of this video, you'll understand how to build reactive applications that are faster, simpler, and more maintainable.

Let's get started!

---

### [02:00 - 08:00] The Problem with Traditional Change Detection

**[SCREEN: VS Code - traditional component]**

Let me show you how Angular traditionally handles reactivity. Here's a simple counter component:

```typescript
export class CounterComponent {
  count = 0;

  increment() {
    this.count++;
  }
}
```

This works, right? When we click the button, the count increases, and the template updates. But here's what's happening behind the scenes:

**[SCREEN: Diagram of component tree]**

When `count` changes, Angular doesn't know WHAT changed. It only knows SOMETHING might have changed. So it checks the ENTIRE component tree to find what needs updating.

**[ANIMATION: Highlight all components being checked]**

For a small app, this is fine. But imagine an app with hundreds of components. Every time ANY value changes, Angular checks EVERYTHING. That's a lot of unnecessary work!

**[SCREEN: Performance graph showing traditional change detection]**

This is called "dirty checking" and it's powered by Zone.js. Zone.js monkey-patches browser APIs to detect when things might have changed. It's clever, but it has overhead.

**[SCREEN: Back to VS Code]**

There's another problem. Look at this code:

```typescript
items = [1, 2, 3];

addItem() {
  this.items.push(4);  // Did this change anything?
}
```

Angular has to guess whether this changed anything. It can't tell if `push()` actually modified the array or not.

So we need a better way. We need Angular to know EXACTLY what changed. That's where Signals come in.

---

### [08:00 - 15:00] Introducing Signals

**[SCREEN: New VS Code file]**

Here's the same counter, but with Signals:

```typescript
import { signal } from '@angular/core';

export class CounterComponent {
  count = signal(0);

  increment() {
    this.count.update(n => n + 1);
  }
}
```

**[HIGHLIGHT: signal(0)]**

Instead of a regular variable, we create a Signal with `signal()`. This tells Angular: "Hey, this is reactive state. Track it!"

**[HIGHLIGHT: count.update()]**

When we update it, we use `.update()` instead of `++`. This explicitly tells Angular: "This value changed!"

**[SCREEN: Template]**

In the template, we call the signal as a function:

```html
<p>Count: {{ count() }}</p>
```

**[HIGHLIGHT: count()]**

Notice the parentheses. Signals are functions. Calling them does two things:
1. Returns the current value
2. Registers a dependency

**[SCREEN: Diagram showing signal dependency tracking]**

When the template reads `count()`, Angular says: "Okay, this template depends on the count signal. If count changes, update THIS template."

**[ANIMATION: Show count changing and only that part of template updating]**

Now when count changes, Angular knows EXACTLY what to update. No more checking the entire tree!

**[SCREEN: Performance comparison graph]**

The result? Much better performance, especially in large apps.

---

### [15:00 - 22:00] Working with Signals

**[SCREEN: VS Code - new example]**

Let's explore the Signal API. There are three main ways to work with signals:

**1. Reading values**

```typescript
const count = signal(5);
console.log(count());  // 5
```

Always call with parentheses to read the value.

**2. Setting values**

```typescript
count.set(10);  // count is now 10
```

Use `.set()` to replace the value completely.

**3. Updating values**

```typescript
count.update(n => n + 1);  // count is now 11
```

Use `.update()` when the new value depends on the old value.

**[SCREEN: Side-by-side comparison]**

When should you use each?

```typescript
// Use set() when value doesn't depend on old value
reset() {
  this.count.set(0);
}

// Use update() when it does
increment() {
  this.count.update(n => n + 1);
}
```

**[SCREEN: Array example]**

Signals work with any type, including arrays and objects:

```typescript
items = signal<string[]>([]);

addItem(item: string) {
  this.items.update(arr => [...arr, item]);
}
```

**[HIGHLIGHT: [...arr, item]]**

Important: Always create NEW arrays or objects. Don't mutate!

```typescript
// ❌ Wrong - mutates the array
this.items().push(item);

// ✅ Correct - creates new array
this.items.update(arr => [...arr, item]);
```

Why? Because Angular compares references. If you mutate, the reference stays the same, and Angular thinks nothing changed.

---

### [22:00 - 30:00] Computed Signals

**[SCREEN: New example - shopping cart]**

Now let's talk about computed signals. These are signals that derive their value from other signals.

```typescript
import { signal, computed } from '@angular/core';

export class CartComponent {
  items = signal<Product[]>([]);
  
  total = computed(() => {
    return this.items().reduce((sum, item) => sum + item.price, 0);
  });
}
```

**[HIGHLIGHT: computed()]**

`computed()` creates a read-only signal that automatically recalculates when its dependencies change.

**[SCREEN: Template]**

```html
<p>Total: ${{ total() }}</p>
```

**[DEMO: Add item to cart]**

Watch what happens when I add an item...

**[ANIMATION: Show items changing, total automatically updating]**

The total updates automatically! We didn't have to manually recalculate it. The computed signal tracks that it depends on `items`, and when `items` changes, it recalculates.

**[SCREEN: More complex example]**

You can chain computed signals:

```typescript
items = signal<Product[]>([]);

subtotal = computed(() =>
  this.items().reduce((sum, item) => sum + item.price, 0)
);

tax = computed(() =>
  this.subtotal() * 0.1
);

total = computed(() =>
  this.subtotal() + this.tax()
);
```

**[DIAGRAM: Show dependency chain]**

`items` → `subtotal` → `tax` → `total`

When `items` changes, all three computed signals update automatically, in the right order.

**[SCREEN: Performance note]**

Computed signals are also memoized. They only recalculate when dependencies change:

```typescript
console.log(this.total());  // Calculates
console.log(this.total());  // Returns cached value
console.log(this.total());  // Returns cached value

this.items.update(arr => [...arr, newItem]);
console.log(this.total());  // Recalculates
```

This makes them very efficient!

---

### [30:00 - 37:00] Effects

**[SCREEN: New example]**

Sometimes you need to react to changes with side effects. That's where `effect()` comes in:

```typescript
import { signal, effect } from '@angular/core';

export class TodoComponent {
  todos = signal<Todo[]>([]);
  
  constructor() {
    effect(() => {
      const todos = this.todos();
      localStorage.setItem('todos', JSON.stringify(todos));
    });
  }
}
```

**[HIGHLIGHT: effect()]**

This effect runs whenever `todos` changes and saves to localStorage.

**[SCREEN: Diagram]**

Effects are different from computed signals:

**Computed**:
- Returns a value
- Read-only
- For deriving data

**Effect**:
- Performs side effects
- Doesn't return a value
- For localStorage, API calls, logging, etc.

**[SCREEN: When effects run]**

Effects run:
1. Once immediately when created
2. Whenever dependencies change

```typescript
count = signal(0);

constructor() {
  effect(() => {
    console.log('Count is:', this.count());
  });
  // Logs immediately: "Count is: 0"
}

increment() {
  this.count.update(n => n + 1);
  // Effect runs again: "Count is: 1"
}
```

**[SCREEN: Cleanup]**

Effects can be cleaned up:

```typescript
const cleanup = effect(() => {
  console.log(this.count());
});

// Later...
cleanup();  // Stop the effect
```

But usually, you don't need to. Effects automatically stop when the component is destroyed.

**[SCREEN: Best practice]**

**Rule of thumb**: 
- Need a value? Use `computed()`
- Need a side effect? Use `effect()`

---

### [37:00 - 39:00] NEW: linkedSignal()

**[SCREEN: New Angular 21 feature]**

Before we wrap up, let me show you one more signal type that's NEW in Angular 21: `linkedSignal()`!

**[SCREEN: Example]**

```typescript
import { signal, linkedSignal } from '@angular/core';

country = signal('USA');

// Derives from country but can be overridden
city = linkedSignal(() => {
  return this.country() === 'USA' ? 'New York' : 'London';
});
```

**[HIGHLIGHT: linkedSignal]**

`linkedSignal()` is like a hybrid:
- It derives its value from other signals (like `computed()`)
- But you can also update it directly (like `signal()`)

**[SCREEN: Use case]**

Perfect for form fields with smart defaults:

```typescript
userType = signal('student');

// Default access level based on user type, but editable
accessLevel = linkedSignal(() => {
  return this.userType() === 'student' ? 1 : 
         this.userType() === 'teacher' ? 5 : 10;
});

// User can override it
changeAccess(level: number) {
  this.accessLevel.set(level);
}
```

When `userType` changes, `accessLevel` resets to the default. But users can still override it!

We'll explore this more in the exercises.

---

### [39:00 - 40:00] Recap and Next Steps

**[SCREEN: Summary slide]**

Let's recap what we learned:

1. **Signals** - Reactive primitives that notify Angular of changes
2. **signal()** - Create writable signals
3. **computed()** - Derive values automatically
4. **effect()** - React to changes with side effects
5. **Immutability** - Always create new arrays/objects

**[SCREEN: Benefits slide]**

Why use Signals?
- ✅ Better performance
- ✅ Simpler code
- ✅ Automatic dependency tracking
- ✅ No Zone.js needed
- ✅ Type-safe

**[SCREEN: Next steps]**

In the next video, we'll build a real shopping cart application using everything we learned. You'll see how Signals work in a real-world scenario.

Then, check out the exercises. There are three hands-on exercises that will help you master Signals:
1. Counter app - Learn the basics
2. Shopping cart - Work with arrays and computed signals
3. Todo app - Build a complete application

**[SCREEN: Closing slide]**

Thanks for watching! See you in the next video where we'll build something real.

Happy coding!

---

## Video 2: Live Coding - Building a Shopping Cart
**Duration**: 25 minutes  
**Format**: Live coding session

### [00:00 - 02:00] Introduction

**[SCREEN: VS Code - empty component]**

Hey everyone! In the last video, we learned about Signals. Now let's build something real: a shopping cart with automatic total calculation.

**[SCREEN: Demo of finished app]**

Here's what we're building:
- List of products
- Add to cart button
- Cart with items
- Automatic subtotal, tax, and total calculation
- Remove from cart

Everything will update automatically using Signals. Let's dive in!

---

### [02:00 - 05:00] Setting Up the Component

**[TYPE: Component skeleton]**

```typescript
import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Product {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="cart-container">
      <h1>Shopping Cart</h1>
    </div>
  `
})
export class CartComponent {
  // We'll add our signals here
}
```

**[EXPLAIN while typing]**

First, we import what we need: `signal` and `computed` from Angular core. We define a `Product` interface for type safety.

---

### [05:00 - 08:00] Creating the Products Signal

**[TYPE: Products signal]**

```typescript
products = signal<Product[]>([
  { id: 1, name: 'Laptop', price: 999.99 },
  { id: 2, name: 'Mouse', price: 29.99 },
  { id: 3, name: 'Keyboard', price: 79.99 },
  { id: 4, name: 'Monitor', price: 299.99 }
]);
```

**[EXPLAIN]**

We create a signal with our products. In a real app, this might come from an API, but for now, we'll hardcode it.

---

### [08:00 - 10:00] Creating the Cart Signal

**[TYPE: Cart signal]**

```typescript
cartItems = signal<Product[]>([]);
```

**[EXPLAIN]**

The cart starts empty. This is our main state - everything else will derive from this.

---

### [10:00 - 15:00] Adding Computed Signals

**[TYPE: Computed signals]**

```typescript
subtotal = computed(() => {
  return this.cartItems().reduce((sum, item) => sum + item.price, 0);
});

tax = computed(() => {
  return this.subtotal() * 0.1;  // 10% tax
});

total = computed(() => {
  return this.subtotal() + this.tax();
});

itemCount = computed(() => {
  return this.cartItems().length;
});
```

**[EXPLAIN each one]**

- `subtotal` - Sums all item prices using `reduce()`
- `tax` - 10% of subtotal (notice it reads from another computed signal!)
- `total` - Subtotal plus tax
- `itemCount` - Number of items

These will all update automatically when `cartItems` changes. That's the power of computed signals!

---

### [15:00 - 18:00] Adding Methods

**[TYPE: Methods]**

```typescript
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
```

**[EXPLAIN]**

- `addToCart` - Uses spread operator to create new array with added item
- `removeFromCart` - Uses `filter()` to create new array without the item
- `clearCart` - Sets cart to empty array

Remember: Always create new arrays, never mutate!

---

### [18:00 - 24:00] Building the Template

**[TYPE: Template]**

```typescript
template: `
  <div class="cart-container">
    <h1>Shopping Cart</h1>
    
    <div class="layout">
      <!-- Products -->
      <div class="products">
        <h2>Products</h2>
        @for (product of products(); track product.id) {
          <div class="product-card">
            <h3>{{ product.name }}</h3>
            <p>\${{ product.price.toFixed(2) }}</p>
            <button (click)="addToCart(product)">
              Add to Cart
            </button>
          </div>
        }
      </div>
      
      <!-- Cart -->
      <div class="cart">
        <h2>Your Cart ({{ itemCount() }} items)</h2>
        
        @if (cartItems().length === 0) {
          <p>Cart is empty</p>
        } @else {
          @for (item of cartItems(); track item.id) {
            <div class="cart-item">
              <span>{{ item.name }}</span>
              <span>\${{ item.price.toFixed(2) }}</span>
              <button (click)="removeFromCart(item.id)">
                Remove
              </button>
            </div>
          }
          
          <div class="totals">
            <p>Subtotal: \${{ subtotal().toFixed(2) }}</p>
            <p>Tax: \${{ tax().toFixed(2) }}</p>
            <p><strong>Total: \${{ total().toFixed(2) }}</strong></p>
            <button (click)="clearCart()">Clear Cart</button>
          </div>
        }
      </div>
    </div>
  </div>
`
```

**[EXPLAIN key parts]**

- Using `@for` for loops (Angular 21 syntax)
- Using `@if/@else` for conditionals
- Calling signals with `()` everywhere
- `track` for performance

---

### [24:00 - 25:00] Demo and Wrap Up

**[RUN: nx serve]**

Let's see it in action!

**[DEMO: Add items, remove items, show totals updating]**

Look at that! Every time we add or remove an item, all the totals update automatically. We didn't have to manually recalculate anything. That's the magic of Signals!

**[SCREEN: Code overview]**

The key takeaways:
- One source of truth: `cartItems`
- Everything else derives from it
- Automatic updates everywhere
- Clean, readable code

Try building this yourself, and then move on to the exercises!

---

## Video 3: Exercise Walkthrough
**Duration**: 20 minutes  
**Format**: Solution explanation

### [00:00 - 02:00] Introduction

**[SCREEN: Exercise list]**

Welcome to the exercise walkthrough! Let's go through the three exercises and their solutions.

If you haven't tried the exercises yet, pause this video and give them a shot first. You'll learn more by trying!

Ready? Let's go!

---

### [02:00 - 07:00] Exercise 1: Counter App

**[SCREEN: Exercise description]**

Exercise 1 asks you to build a counter with:
- Increment/decrement buttons
- Reset button
- Status display (positive/negative/zero)

**[SCREEN: Solution code]**

Here's the solution:

```typescript
count = signal(0);

status = computed(() => {
  const value = this.count();
  if (value > 0) return 'Positive';
  if (value < 0) return 'Negative';
  return 'Zero';
});

increment() {
  this.count.update(n => n + 1);
}

decrement() {
  this.count.update(n => n - 1);
}

reset() {
  this.count.set(0);
}
```

**[EXPLAIN]**

The key concepts:
- `count` is a writable signal
- `status` is a computed signal that derives from `count`
- Methods use `update()` for increment/decrement
- Reset uses `set()` since it doesn't depend on current value

**[SCREEN: Template]**

```html
<p>Count: {{ count() }}</p>
<p>Status: {{ status() }}</p>
<button (click)="increment()">+</button>
<button (click)="decrement()">-</button>
<button (click)="reset()">Reset</button>
```

Simple and reactive!

---

### [07:00 - 14:00] Exercise 2: Shopping Cart

**[SCREEN: Exercise description]**

Exercise 2 is the shopping cart we built in the live coding video. The key learning points:

**[SCREEN: Code highlights]**

1. **Working with arrays**:
```typescript
addToCart(product: Product) {
  this.cartItems.update(items => [...items, product]);
}
```

Always create new arrays!

2. **Chaining computed signals**:
```typescript
subtotal = computed(() => /* sum prices */);
tax = computed(() => this.subtotal() * 0.1);
total = computed(() => this.subtotal() + this.tax());
```

Computed signals can read other computed signals.

3. **Using reduce for totals**:
```typescript
subtotal = computed(() => {
  return this.cartItems().reduce((sum, item) => sum + item.price, 0);
});
```

`reduce()` is perfect for calculating totals.

**[DEMO: Run the solution]**

See how everything updates automatically? That's the power of reactive programming!

---

### [14:00 - 20:00] Exercise 3: Todo App

**[SCREEN: Exercise description]**

Exercise 3 is the most complex: a full todo app with filtering, sorting, and localStorage.

**[SCREEN: State signals]**

```typescript
todos = signal<Todo[]>([]);
filter = signal<Filter>('all');
sortBy = signal<SortBy>('date');
```

Three separate signals for different aspects of state.

**[SCREEN: Computed pipeline]**

```typescript
filteredTodos = computed(() => {
  const todos = this.todos();
  const filter = this.filter();
  // filtering logic
});

sortedTodos = computed(() => {
  const todos = [...this.filteredTodos()];
  const sort = this.sortBy();
  // sorting logic
});
```

This creates a pipeline: todos → filtered → sorted

**[SCREEN: Effect for localStorage]**

```typescript
constructor() {
  effect(() => {
    const todos = this.todos();
    localStorage.setItem('todos', JSON.stringify(todos));
  });
}
```

Whenever todos change, save to localStorage. Perfect use of effects!

**[SCREEN: Immutable updates]**

```typescript
toggleTodo(id: number) {
  this.todos.update(todos =>
    todos.map(todo =>
      todo.id === id 
        ? { ...todo, completed: !todo.completed }
        : todo
    )
  );
}
```

Use `map()` to create a new array with the updated todo.

**[DEMO: Run the solution]**

Try adding todos, filtering, sorting. Everything works together seamlessly!

---

### [20:00] Wrap Up

**[SCREEN: Summary]**

Great job completing the exercises! You now know:
- How to create and use signals
- How to build computed signals
- How to use effects
- How to work with arrays immutably
- How to build real applications with Signals

Keep practicing, and see you in Day 3!

---

**End of Video Scripts**

