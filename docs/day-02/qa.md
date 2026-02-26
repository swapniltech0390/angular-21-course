# Day 2: Q&A - Signals & Reactivity 🤔

Common questions and answers about Signals in Angular 21.

## Basic Concepts

### Q1: What exactly is a Signal?

**A**: A Signal is a reactive primitive that holds a value and notifies Angular when that value changes. Think of it as a "smart variable" that Angular can track automatically.

```typescript
// Regular variable - Angular doesn't know when it changes
count = 0;

// Signal - Angular knows exactly when it changes
count = signal(0);
```

When you update a signal, Angular knows precisely what changed and can update only the affected parts of your UI.

---

### Q2: Why do I need to call signals with `()`?

**A**: Signals are functions, not properties. Calling them with `()` does two things:

1. **Returns the current value**
2. **Registers a dependency** (so Angular knows to update when it changes)

```typescript
const count = signal(5);

// ❌ Wrong - returns the signal function itself
console.log(count);  // [Function]

// ✅ Correct - returns the value
console.log(count());  // 5
```

In templates:
```typescript
// ❌ Wrong
<p>Count: {{ count }}</p>  // Shows [Function]

// ✅ Correct
<p>Count: {{ count() }}</p>  // Shows 5
```

---

### Q3: What's the difference between `set()` and `update()`?

**A**: 

**`set()`** - Replaces the value completely:
```typescript
count.set(10);  // count is now 10
count.set(20);  // count is now 20
```

**`update()`** - Transforms the current value:
```typescript
count.update(n => n + 1);  // Increments by 1
count.update(n => n * 2);  // Doubles the value
```

**When to use each**:
- Use `set()` when the new value doesn't depend on the old value
- Use `update()` when you need the current value to calculate the new value

```typescript
// Good use of set()
reset() {
  this.count.set(0);
}

// Good use of update()
increment() {
  this.count.update(n => n + 1);
}
```

---

## Computed Signals

### Q4: When should I use `computed()` vs `effect()`?

**A**: 

**Use `computed()` when**:
- You're deriving a value from other signals
- You need a read-only value
- You want automatic memoization

```typescript
// ✅ Good - deriving a value
double = computed(() => this.count() * 2);
```

**Use `effect()` when**:
- You need side effects (localStorage, API calls, logging)
- You're NOT returning a value
- You need to react to changes

```typescript
// ✅ Good - side effect
effect(() => {
  console.log('Count changed:', this.count());
});
```

**Rule of thumb**: If you're returning a value, use `computed()`. If you're doing something (side effect), use `effect()`.

---

### Q5: Can I update a computed signal?

**A**: No! Computed signals are read-only. They automatically update when their dependencies change.

```typescript
count = signal(5);
double = computed(() => this.count() * 2);

// ❌ Wrong - computed signals are read-only
double.set(20);  // Error!

// ✅ Correct - update the source signal
this.count.set(10);  // double automatically becomes 20
```

---

### Q6: Can a computed signal depend on another computed signal?

**A**: Yes! You can chain computed signals:

```typescript
count = signal(5);
double = computed(() => this.count() * 2);
quadruple = computed(() => this.double() * 2);

console.log(this.quadruple());  // 20

this.count.set(10);
console.log(this.quadruple());  // 40 (automatically updated!)
```

This creates a reactive dependency chain where changes propagate automatically.

---

## Arrays and Objects

### Q7: Why can't I just push to an array signal?

**A**: Signals need immutable updates to detect changes properly.

```typescript
items = signal([1, 2, 3]);

// ❌ Wrong - mutates the array
items().push(4);  // Angular won't detect this!

// ✅ Correct - creates new array
items.update(arr => [...arr, 4]);
```

**Why?** Angular compares references. If you mutate the array, the reference stays the same, so Angular thinks nothing changed.

---

### Q8: How do I update a specific item in an array signal?

**A**: Use `map()` to create a new array with the updated item:

```typescript
todos = signal([
  { id: 1, text: 'Buy milk', done: false },
  { id: 2, text: 'Walk dog', done: false }
]);

// Toggle todo with id 1
toggleTodo(id: number) {
  this.todos.update(todos =>
    todos.map(todo =>
      todo.id === id 
        ? { ...todo, done: !todo.done }  // Update this one
        : todo  // Keep others unchanged
    )
  );
}
```

---

### Q9: How do I work with nested objects in signals?

**A**: Use spread operators to create new objects at each level:

```typescript
user = signal({
  name: 'John',
  address: {
    city: 'New York',
    zip: '10001'
  }
});

// Update nested property
updateCity(newCity: string) {
  this.user.update(user => ({
    ...user,  // Copy top level
    address: {
      ...user.address,  // Copy nested level
      city: newCity  // Update specific property
    }
  }));
}
```

---

## Effects

### Q10: When do effects run?

**A**: Effects run:
1. **Once immediately** when created
2. **Whenever their dependencies change**

```typescript
count = signal(0);

constructor() {
  effect(() => {
    console.log('Count is:', this.count());
  });
  // Logs: "Count is: 0" immediately
  
  this.count.set(5);
  // Logs: "Count is: 5" after update
}
```

---

### Q11: How do I clean up an effect?

**A**: Effects return a cleanup function. Call it to stop the effect:

```typescript
constructor() {
  const cleanup = effect(() => {
    console.log('Count:', this.count());
  });
  
  // Later, stop the effect
  cleanup();
}
```

For component cleanup, effects automatically stop when the component is destroyed.

---

### Q12: Can I use async/await in effects?

**A**: Not directly, but you can call async functions:

```typescript
// ❌ Wrong - effect can't be async
effect(async () => {
  const data = await fetch('/api/data');
});

// ✅ Correct - call async function inside
effect(() => {
  const id = this.userId();
  this.loadUser(id);  // async method
});

async loadUser(id: number) {
  const data = await fetch(`/api/users/${id}`);
  // handle data
}
```

---

## Performance

### Q13: Are signals faster than traditional change detection?

**A**: Yes! Signals provide:
- **Fine-grained updates**: Only affected components update
- **No Zone.js overhead**: Zoneless mode is possible
- **Automatic optimization**: Computed signals are memoized

Traditional:
```typescript
// Angular checks entire component tree
this.count++;
```

Signals:
```typescript
// Angular knows exactly what changed
this.count.update(n => n + 1);
```

---

### Q14: Do computed signals recalculate every time I read them?

**A**: No! Computed signals are memoized. They only recalculate when dependencies change:

```typescript
count = signal(5);
expensive = computed(() => {
  console.log('Calculating...');
  return this.count() * 1000;
});

console.log(this.expensive());  // Logs: "Calculating..." then 5000
console.log(this.expensive());  // Just returns 5000 (cached)
console.log(this.expensive());  // Just returns 5000 (cached)

this.count.set(10);
console.log(this.expensive());  // Logs: "Calculating..." then 10000
```

---

## Common Mistakes

### Q15: Why isn't my template updating?

**A**: Common causes:

1. **Forgot to call the signal**:
```typescript
// ❌ Wrong
<p>{{ count }}</p>

// ✅ Correct
<p>{{ count() }}</p>
```

2. **Mutating instead of updating**:
```typescript
// ❌ Wrong
this.items().push(newItem);

// ✅ Correct
this.items.update(arr => [...arr, newItem]);
```

3. **Not using the signal in the template**:
```typescript
// If you don't read the signal in the template,
// Angular won't track it
```

---

### Q16: Can I use signals with ngModel?

**A**: Not directly, but you can use regular properties:

```typescript
// For forms, use regular properties
inputValue = '';

// Update signal when needed
onSubmit() {
  this.mySignal.set(this.inputValue);
}
```

Or use Signal Forms (covered in Day 9-10).

---

### Q17: Should I convert all my code to signals?

**A**: Not necessarily! Use signals when:
- ✅ You're building new features
- ✅ You want better performance
- ✅ You want simpler reactivity
- ✅ You're using zoneless mode

Keep existing code if:
- ❌ It's working fine
- ❌ It's complex to migrate
- ❌ You're not seeing performance issues

Signals and traditional approaches can coexist.

---

## Advanced

### Q18: Can signals work with RxJS?

**A**: Yes! Angular provides utilities:

```typescript
import { toSignal, toObservable } from '@angular/core/rxjs-interop';

// Observable to Signal
data$ = this.http.get('/api/data');
data = toSignal(this.data$);

// Signal to Observable
count = signal(0);
count$ = toObservable(this.count);
```

---

### Q19: What's the difference between signals and BehaviorSubject?

**A**:

**BehaviorSubject** (RxJS):
```typescript
count$ = new BehaviorSubject(0);

// Read
this.count$.subscribe(value => console.log(value));

// Write
this.count$.next(5);
```

**Signal**:
```typescript
count = signal(0);

// Read
console.log(this.count());

// Write
this.count.set(5);
```

**Key differences**:
- Signals are simpler (no subscribe/unsubscribe)
- Signals are synchronous
- Signals integrate better with Angular's change detection
- BehaviorSubject is better for complex async operations

---

### Q20: Can I create custom signal-based utilities?

**A**: Yes! Signals are composable:

```typescript
// Custom hook-like utility
function useCounter(initial = 0) {
  const count = signal(initial);
  
  return {
    count: count.asReadonly(),
    increment: () => count.update(n => n + 1),
    decrement: () => count.update(n => n - 1),
    reset: () => count.set(initial)
  };
}

// Usage
counter = useCounter(10);
```

---

## Troubleshooting

### Q21: My effect runs too many times. Why?

**A**: Effects run whenever ANY dependency changes. Check what signals you're reading:

```typescript
// This effect depends on BOTH signals
effect(() => {
  console.log(this.count(), this.name());
  // Runs when count OR name changes
});

// Split into separate effects if needed
effect(() => console.log('Count:', this.count()));
effect(() => console.log('Name:', this.name()));
```

---

### Q22: Can I use signals in services?

**A**: Absolutely! Signals work great in services:

```typescript
@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<Product[]>([]);
  
  // Expose as readonly
  readonly items$ = this.items.asReadonly();
  
  readonly total = computed(() =>
    this.items().reduce((sum, item) => sum + item.price, 0)
  );
  
  addItem(product: Product) {
    this.items.update(items => [...items, product]);
  }
}
```

---

## Best Practices

### Q23: Should I make all signals readonly?

**A**: Expose signals as readonly when they shouldn't be modified externally:

```typescript
export class MyComponent {
  // Private writable signal
  private _count = signal(0);
  
  // Public readonly signal
  readonly count = this._count.asReadonly();
  
  // Public methods to modify
  increment() {
    this._count.update(n => n + 1);
  }
}
```

This prevents external code from calling `set()` or `update()`.

---

### Q24: How do I organize signals in a large component?

**A**: Group related signals and computed signals:

```typescript
export class TodoComponent {
  // === State Signals ===
  private todos = signal<Todo[]>([]);
  private filter = signal<Filter>('all');
  private sortBy = signal<SortBy>('date');
  
  // === Computed Signals ===
  readonly filteredTodos = computed(() => /* ... */);
  readonly sortedTodos = computed(() => /* ... */);
  readonly stats = computed(() => ({
    total: this.todos().length,
    active: this.todos().filter(t => !t.done).length,
    completed: this.todos().filter(t => t.done).length
  }));
  
  // === Effects ===
  constructor() {
    effect(() => this.saveToStorage());
  }
  
  // === Methods ===
  addTodo(text: string) { /* ... */ }
  toggleTodo(id: number) { /* ... */ }
}
```

---

### Q25: Any final tips for working with signals?

**A**: 

1. **Start simple** - Don't over-engineer
2. **Use TypeScript** - Type safety helps catch errors
3. **Keep signals focused** - One signal, one responsibility
4. **Prefer computed over effects** - Computed is more efficient
5. **Think immutably** - Always create new arrays/objects
6. **Read the docs** - Angular's signal docs are excellent
7. **Practice** - Build small apps to get comfortable

---

**Still have questions?** Check the official [Angular Signals documentation](https://angular.dev/guide/signals) or ask in the Angular community forums!

