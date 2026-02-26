# Day 2: Signals & Reactivity - Lecture Notes 📚

## Welcome Back! 👋

Hey there! Ready for Day 2? Today we're tackling one of the coolest features in Angular 21: Signals. If you've been developing with Angular for a while, you've probably had those moments where you're like "why is this re-rendering?" or "how do I make this value update automatically?" Well, Signals are here to save the day!

## Table of Contents

1. [The Problem We're Solving](#the-problem)
2. [What Are Signals?](#what-are-signals)
3. [Creating Your First Signal](#first-signal)
4. [Reading and Updating Signals](#reading-updating)
5. [Computed Signals](#computed-signals)
6. [Effects and Side Effects](#effects)
7. [Real-World Patterns](#patterns)
8. [Common Mistakes](#mistakes)
9. [Best Practices](#best-practices)
10. [Summary](#summary)

---

## The Problem We're Solving {#the-problem}

### The Old Way: Change Detection Headaches

Let me tell you a story. You're building a shopping cart. You have a list of items, and you want to show the total. Simple, right?

```typescript
// The old way
export class ShoppingCartComponent {
  items = [
    { name: 'Book', price: 20 },
    { name: 'Pen', price: 5 }
  ];
  
  get total() {
    return this.items.reduce((sum, item) => sum + item.price, 0);
  }
}
```

This works, but here's the thing: Angular has to check this getter on EVERY change detection cycle. Add an item? Check. Click a button somewhere else? Check. Mouse move? Check (in some cases).

It's like having someone constantly asking "did anything change? did anything change? did anything change?" even when nothing changed. Exhausting, right?

### The Performance Problem

In a small app, this isn't a big deal. But imagine you have:
- 100 components on the page
- Each with multiple getters
- Each getter doing calculations
- Change detection running frequently

Suddenly, your app feels sluggish. Users notice. You notice. Everyone's unhappy. 😢

### The Predictability Problem

Here's another fun one: Sometimes you change a value and... nothing happens. The UI doesn't update. So you add `ChangeDetectorRef` and manually trigger detection. Now it works, but you're not sure why, and you're scared to touch it.

Or worse: Everything updates when you change ONE thing. Your entire component tree re-renders because Angular isn't sure what depends on what.

## What Are Signals? {#what-are-signals}

### The Simple Answer

A Signal is a wrapper around a value that knows when it changes and can tell other things about it.

Think of it like a smart variable that:
1. Holds a value
2. Knows when that value changes
3. Can notify anyone who cares about those changes
4. Tracks who's reading it

### The Slightly Technical Answer

Signals implement the Observer pattern with automatic dependency tracking. When you read a signal inside a computed signal or effect, Angular automatically knows "oh, this thing depends on that signal" and will re-run it when the signal changes.

### Why "Signal"?

The name comes from the idea of "signaling" changes. When a signal's value changes, it signals to all its dependents "hey, I changed!" and they can react accordingly.

It's like a notification system built into your data. 📱

### The Mental Model

Think of Signals like this:

```
Regular Variable:
value = 5
// Just sits there. No one knows if it changes.

Signal:
value = signal(5)
// Actively tracks changes and notifies dependents
```

## Creating Your First Signal {#first-signal}

### The Basics

Creating a signal is super simple:

```typescript
import { signal } from '@angular/core';

export class MyComponent {
  // Create a signal with an initial value
  count = signal(0);
  name = signal('John');
  isActive = signal(true);
  items = signal<string[]>([]);
}
```

That's it! You've created signals. 🎉

### Type Inference

TypeScript is smart enough to infer the type:

```typescript
count = signal(0);        // Signal<number>
name = signal('John');    // Signal<string>
isActive = signal(true);  // Signal<boolean>
```

But you can be explicit if you want:

```typescript
count = signal<number>(0);
items = signal<Product[]>([]);
```

### Initial Values

Signals MUST have an initial value. You can't do this:

```typescript
// ❌ Error: Signal needs an initial value
count = signal();
```

If you don't have a value yet, use `null` or `undefined`:

```typescript
user = signal<User | null>(null);
data = signal<string | undefined>(undefined);
```

## Reading and Updating Signals {#reading-updating}

### Reading Signal Values

Here's where it gets a tiny bit weird at first. To read a signal's value, you call it like a function:

```typescript
count = signal(0);

// Reading the value
console.log(count());  // 0

// NOT like this:
console.log(count);    // This gives you the Signal object, not the value!
```

Why the parentheses? Because that's how Angular tracks who's reading the signal. When you call `count()`, Angular knows "oh, this code depends on count" and can set up the reactive relationship.

### In Templates

In templates, you also use the parentheses:

```html
<p>Count: {{ count() }}</p>
<p>Name: {{ name() }}</p>
<p>Active: {{ isActive() ? 'Yes' : 'No' }}</p>
```

I know, I know. It looks weird at first. You'll get used to it, I promise! After a day or two, it becomes second nature.

### Updating Signals: set()

To change a signal's value completely, use `set()`:

```typescript
count = signal(0);

// Set a new value
count.set(5);
console.log(count());  // 5

count.set(10);
console.log(count());  // 10
```

Simple and straightforward!

### Updating Signals: update()

When you want to update based on the current value, use `update()`:

```typescript
count = signal(0);

// Update based on current value
count.update(current => current + 1);
console.log(count());  // 1

count.update(current => current + 1);
console.log(count());  // 2

// This is cleaner than:
count.set(count() + 1);  // Works, but update() is more idiomatic
```

The `update()` method gives you the current value and expects you to return the new value.

### Working with Objects

For objects, you typically want to create a new object:

```typescript
user = signal({ name: 'John', age: 30 });

// Update the entire object
user.set({ name: 'Jane', age: 25 });

// Update based on current value
user.update(current => ({
  ...current,
  age: current.age + 1
}));
```

Why create a new object? Because Signals use reference equality to detect changes. If you mutate the object directly, the Signal won't know it changed:

```typescript
// ❌ DON'T DO THIS
user().age = 31;  // Signal doesn't know about this change!

// ✅ DO THIS
user.update(u => ({ ...u, age: 31 }));
```

### Working with Arrays

Same deal with arrays - create new arrays:

```typescript
items = signal<string[]>([]);

// Add an item
items.update(current => [...current, 'new item']);

// Remove an item
items.update(current => current.filter(item => item !== 'remove me'));

// Update an item
items.update(current => 
  current.map(item => item === 'old' ? 'new' : item)
);
```

## Computed Signals {#computed-signals}

### The Magic of Computed

This is where Signals really shine! A computed signal automatically updates when its dependencies change.

```typescript
import { signal, computed } from '@angular/core';

export class ShoppingCartComponent {
  items = signal([
    { name: 'Book', price: 20, quantity: 2 },
    { name: 'Pen', price: 5, quantity: 5 }
  ]);
  
  // This automatically updates when items changes!
  total = computed(() => {
    return this.items().reduce((sum, item) => 
      sum + (item.price * item.quantity), 0
    );
  });
  
  itemCount = computed(() => {
    return this.items().reduce((sum, item) => 
      sum + item.quantity, 0
    );
  });
}
```

Now in your template:

```html
<p>Total Items: {{ itemCount() }}</p>
<p>Total Price: ${{ total() }}</p>
```

When you add or remove items, `total` and `itemCount` automatically update. No manual change detection. No getters running on every cycle. Just pure, efficient reactivity. ✨

### How It Works

When you create a computed signal, Angular:
1. Runs the function once
2. Tracks which signals you read inside it
3. Sets up subscriptions to those signals
4. Re-runs the function only when those signals change

It's like having a smart assistant who knows exactly what to watch and when to update things.

### Computed Signals Are Cached

Here's a cool optimization: computed signals cache their value. They only recalculate when a dependency changes:

```typescript
expensiveCalculation = computed(() => {
  console.log('Calculating...');
  return this.items().reduce(/* complex logic */, 0);
});

// First read: logs "Calculating..." and computes
console.log(this.expensiveCalculation());

// Second read: uses cached value, no log
console.log(this.expensiveCalculation());

// Change a dependency
this.items.update(items => [...items, newItem]);

// Next read: logs "Calculating..." and recomputes
console.log(this.expensiveCalculation());
```

This is HUGE for performance. Your expensive calculations only run when they actually need to.

### Chaining Computed Signals

You can build computed signals from other computed signals:

```typescript
items = signal([...]);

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

Angular handles all the dependency tracking automatically. Change `items`, and `subtotal`, `tax`, and `total` all update in the right order. Magic! 🪄

### Computed Signals Are Read-Only

You can't set a computed signal's value:

```typescript
total = computed(() => this.subtotal() + this.tax());

// ❌ Error: computed signals are read-only
total.set(100);
```

This makes sense - the value is derived from other signals, so you should update those instead.

## Effects and Side Effects {#effects}

### What Are Effects?

Sometimes you need to do something when a signal changes - like logging, saving to localStorage, or making an API call. That's what `effect()` is for.

```typescript
import { signal, effect } from '@angular/core';

export class MyComponent {
  count = signal(0);
  
  constructor() {
    // This runs whenever count changes
    effect(() => {
      console.log(`Count is now: ${this.count()}`);
    });
  }
}
```

### When to Use Effects

Use effects for side effects (hence the name!):
- Logging
- Saving to localStorage
- Syncing with external systems
- Analytics tracking
- DOM manipulation (rarely needed)

### When NOT to Use Effects

Don't use effects for:
- Deriving values (use `computed()` instead)
- Updating other signals (can cause infinite loops!)
- Anything that could be a computed signal

```typescript
// ❌ DON'T DO THIS
effect(() => {
  this.total.set(this.subtotal() + this.tax());
});

// ✅ DO THIS
total = computed(() => this.subtotal() + this.tax());
```

### Effect Cleanup

Effects can return a cleanup function:

```typescript
effect((onCleanup) => {
  const timer = setInterval(() => {
    console.log('Tick');
  }, 1000);
  
  // Cleanup when effect re-runs or component destroys
  onCleanup(() => {
    clearInterval(timer);
  });
});
```

This is important for preventing memory leaks!

### Effect Timing

Effects run:
1. Once immediately when created
2. Whenever a dependency changes
3. During Angular's change detection cycle

They're asynchronous by default, so they don't block rendering.

## Real-World Patterns {#patterns}

### Pattern 1: Form State Management

```typescript
export class FormComponent {
  firstName = signal('');
  lastName = signal('');
  email = signal('');
  
  fullName = computed(() => 
    `${this.firstName()} ${this.lastName()}`.trim()
  );
  
  isValid = computed(() => 
    this.firstName().length > 0 &&
    this.lastName().length > 0 &&
    this.email().includes('@')
  );
  
  constructor() {
    // Save to localStorage whenever form changes
    effect(() => {
      localStorage.setItem('formData', JSON.stringify({
        firstName: this.firstName(),
        lastName: this.lastName(),
        email: this.email()
      }));
    });
  }
}
```

### Pattern 2: Loading States

```typescript
export class DataComponent {
  isLoading = signal(false);
  data = signal<any[]>([]);
  error = signal<string | null>(null);
  
  status = computed(() => {
    if (this.isLoading()) return 'loading';
    if (this.error()) return 'error';
    if (this.data().length === 0) return 'empty';
    return 'success';
  });
  
  async loadData() {
    this.isLoading.set(true);
    this.error.set(null);
    
    try {
      const result = await fetch('/api/data');
      this.data.set(await result.json());
    } catch (e) {
      this.error.set('Failed to load data');
    } finally {
      this.isLoading.set(false);
    }
  }
}
```

### Pattern 3: Filtering and Sorting

```typescript
export class ListComponent {
  allItems = signal<Item[]>([]);
  searchTerm = signal('');
  sortBy = signal<'name' | 'date'>('name');
  
  filteredItems = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.allItems().filter(item =>
      item.name.toLowerCase().includes(term)
    );
  });
  
  sortedItems = computed(() => {
    const items = [...this.filteredItems()];
    const sortBy = this.sortBy();
    
    return items.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return a.date.getTime() - b.date.getTime();
    });
  });
}
```

## Common Mistakes {#mistakes}

### Mistake 1: Forgetting the Parentheses

```typescript
// ❌ Wrong
console.log(count);  // Logs the Signal object

// ✅ Right
console.log(count());  // Logs the value
```

We ALL do this at first. You'll probably do it 10 times today. That's okay! Your brain will adjust.

### Mistake 2: Mutating Objects/Arrays

```typescript
items = signal([1, 2, 3]);

// ❌ Wrong - mutates the array
items().push(4);

// ✅ Right - creates new array
items.update(current => [...current, 4]);
```

### Mistake 3: Using Effects for Derived Values

```typescript
// ❌ Wrong
subtotal = signal(0);
effect(() => {
  this.subtotal.set(this.items().reduce(...));
});

// ✅ Right
subtotal = computed(() => 
  this.items().reduce(...)
);
```

### Mistake 4: Creating Signals in Methods

```typescript
// ❌ Wrong - creates new signal on every call
getCount() {
  return signal(0);
}

// ✅ Right - signal is a class property
count = signal(0);
```

### Mistake 5: Not Handling Null/Undefined

```typescript
user = signal<User | null>(null);

// ❌ Wrong - might crash
fullName = computed(() => 
  `${this.user().firstName} ${this.user().lastName}`
);

// ✅ Right - handles null
fullName = computed(() => {
  const user = this.user();
  return user ? `${user.firstName} ${user.lastName}` : 'Guest';
});
```

## Best Practices {#best-practices}

### 1. Use Descriptive Names

```typescript
// ❌ Meh
s1 = signal(0);
s2 = computed(() => this.s1() * 2);

// ✅ Better
count = signal(0);
doubleCount = computed(() => this.count() * 2);
```

### 2. Keep Computed Functions Pure

```typescript
// ❌ Bad - has side effects
total = computed(() => {
  console.log('Calculating...');  // Side effect!
  return this.items().reduce(...);
});

// ✅ Good - pure function
total = computed(() => 
  this.items().reduce(...)
);
```

### 3. Use Signals for Component State

If it's state that can change, make it a signal:

```typescript
// ✅ Good
isOpen = signal(false);
selectedTab = signal(0);
items = signal<Item[]>([]);
```

### 4. Use Computed for Derived Values

If it's calculated from other values, make it computed:

```typescript
// ✅ Good
total = computed(() => ...);
isEmpty = computed(() => this.items().length === 0);
```

### 5. Use Effects Sparingly

Effects are for side effects only. If you find yourself using lots of effects, you might be doing something wrong.

### 6. Initialize Signals at Declaration

```typescript
// ✅ Good
count = signal(0);

// ❌ Avoid
count!: WritableSignal<number>;
constructor() {
  this.count = signal(0);
}
```

### 7. Group Related Signals

```typescript
// ✅ Good organization
// User state
user = signal<User | null>(null);
isLoggedIn = computed(() => this.user() !== null);

// Cart state
cartItems = signal<Item[]>([]);
cartTotal = computed(() => ...);
```

## Summary {#summary}

### What We Learned

1. **Signals** are reactive wrappers around values
2. **Reading** signals requires parentheses: `count()`
3. **Updating** signals uses `set()` or `update()`
4. **Computed** signals automatically update when dependencies change
5. **Effects** handle side effects when signals change

### Key Takeaways

- Signals make your app faster and more predictable
- Use `computed()` for derived values, not `effect()`
- Always create new objects/arrays when updating
- The parentheses will feel natural soon, trust me!
- **NEW**: Use `linkedSignal()` for writable derived state

---

## 🆕 linkedSignal() - The Missing Piece {#linked-signal}

### What is linkedSignal()?

**NEW in Angular 21!** 🎉

Remember how `computed()` gives you read-only derived values? What if you need a derived value that you can also write to? That's where `linkedSignal()` comes in!

Think of it as a hybrid between `signal()` and `computed()`:
- Like `computed()`: It derives its value from other signals
- Like `signal()`: You can update it directly with `set()` or `update()`

### The Problem It Solves

Let's say you have a form where users can select a country, and you want to auto-select a default city, but they should be able to change it:

```typescript
// ❌ The old way - complicated!
export class LocationComponent {
  country = signal('USA');
  city = signal('New York');
  
  constructor() {
    // Manually sync city when country changes
    effect(() => {
      const newCountry = this.country();
      if (newCountry === 'USA') {
        this.city.set('New York');
      } else if (newCountry === 'UK') {
        this.city.set('London');
      }
    });
  }
}
```

This works, but it's messy. You're using `effect()` for state management (which we said not to do!), and it's hard to follow.

### The linkedSignal() Solution

```typescript
import { signal, linkedSignal } from '@angular/core';

export class LocationComponent {
  country = signal('USA');
  
  // ✅ linkedSignal derives from country but can be overridden
  city = linkedSignal(() => {
    const country = this.country();
    return country === 'USA' ? 'New York' : 
           country === 'UK' ? 'London' : 
           'Unknown';
  });
  
  // Users can still change the city manually
  changeCity(newCity: string) {
    this.city.set(newCity);
  }
}
```

**What happens**:
1. Initially, `city` is derived from `country` (New York for USA)
2. User can manually change city: `this.city.set('Los Angeles')`
3. If country changes, city resets to the default for that country
4. User can change it again - it's fully writable!

### Real-World Example: Form with Smart Defaults

```typescript
import { Component, signal, linkedSignal } from '@angular/core';

@Component({
  selector: 'app-user-form',
  template: `
    <div class="form">
      <label>
        User Type:
        <select [value]="userType()" (change)="userType.set($any($event.target).value)">
          <option value="student">Student</option>
          <option value="teacher">Teacher</option>
          <option value="admin">Admin</option>
        </select>
      </label>
      
      <label>
        Access Level:
        <input 
          type="number" 
          [value]="accessLevel()" 
          (input)="accessLevel.set(+$any($event.target).value)"
        />
      </label>
      
      <p>User Type: {{ userType() }}</p>
      <p>Access Level: {{ accessLevel() }}</p>
    </div>
  `
})
export class UserFormComponent {
  // Source signal
  userType = signal<'student' | 'teacher' | 'admin'>('student');
  
  // linkedSignal derives default access level from user type
  // but users can override it
  accessLevel = linkedSignal(() => {
    const type = this.userType();
    switch (type) {
      case 'student': return 1;
      case 'teacher': return 5;
      case 'admin': return 10;
      default: return 0;
    }
  });
}
```

**How it works**:
1. Select "Student" → Access Level auto-sets to 1
2. User manually changes Access Level to 3
3. Select "Teacher" → Access Level resets to 5 (default for teacher)
4. User can change it to 7 if they want

### linkedSignal() vs computed()

| Feature | computed() | linkedSignal() |
|---------|-----------|----------------|
| Derives from other signals | ✅ Yes | ✅ Yes |
| Read-only | ✅ Yes | ❌ No |
| Can be updated with set() | ❌ No | ✅ Yes |
| Can be updated with update() | ❌ No | ✅ Yes |
| Recomputes when sources change | ✅ Yes | ✅ Yes |
| Use case | Pure derived values | Derived values with overrides |

### When to Use linkedSignal()

**Use linkedSignal() when**:
- ✅ You need a default value based on other signals
- ✅ Users should be able to override that default
- ✅ The override should reset when the source changes
- ✅ You're managing form state with smart defaults

**Use computed() when**:
- ✅ The value is purely derived (like total price)
- ✅ Users should never modify it directly
- ✅ It's a calculation, not state

**Use signal() when**:
- ✅ The value is independent
- ✅ It doesn't derive from anything
- ✅ It's the source of truth

### Advanced Pattern: Dependent State

```typescript
import { Component, signal, linkedSignal, computed } from '@angular/core';

@Component({
  selector: 'app-product-filter',
  template: `
    <div>
      <select [value]="category()" (change)="category.set($any($event.target).value)">
        <option value="electronics">Electronics</option>
        <option value="clothing">Clothing</option>
        <option value="books">Books</option>
      </select>
      
      <select [value]="subcategory()" (change)="subcategory.set($any($event.target).value)">
        @for (sub of availableSubcategories(); track sub) {
          <option [value]="sub">{{ sub }}</option>
        }
      </select>
      
      <p>Category: {{ category() }}</p>
      <p>Subcategory: {{ subcategory() }}</p>
    </div>
  `
})
export class ProductFilterComponent {
  // Main category
  category = signal('electronics');
  
  // Subcategory resets when category changes
  subcategory = linkedSignal(() => {
    const cat = this.category();
    // Return first subcategory for the selected category
    return this.getSubcategories(cat)[0];
  });
  
  // Available subcategories (computed, read-only)
  availableSubcategories = computed(() => {
    return this.getSubcategories(this.category());
  });
  
  private getSubcategories(category: string): string[] {
    const map: Record<string, string[]> = {
      electronics: ['Phones', 'Laptops', 'Tablets'],
      clothing: ['Shirts', 'Pants', 'Shoes'],
      books: ['Fiction', 'Non-Fiction', 'Comics']
    };
    return map[category] || [];
  }
}
```

### Common Patterns

#### 1. Form Field with Smart Default
```typescript
// Price based on product type, but editable
productType = signal('basic');
price = linkedSignal(() => {
  const type = this.productType();
  return type === 'basic' ? 10 : type === 'premium' ? 50 : 100;
});
```

#### 2. Cascading Dropdowns
```typescript
// State resets when country changes
country = signal('USA');
state = linkedSignal(() => {
  return this.getStatesForCountry(this.country())[0];
});
```

#### 3. Theme with Custom Overrides
```typescript
// Theme color based on mode, but customizable
mode = signal<'light' | 'dark'>('light');
primaryColor = linkedSignal(() => {
  return this.mode() === 'light' ? '#007bff' : '#0056b3';
});
```

### linkedSignal() Best Practices

**DO**:
- ✅ Use for form fields with smart defaults
- ✅ Use for cascading selections
- ✅ Use when users should be able to override derived values
- ✅ Document why you're using linkedSignal vs computed

**DON'T**:
- ❌ Use for pure calculations (use computed instead)
- ❌ Use when the value should never be overridden
- ❌ Overuse it - most derived values should be computed
- ❌ Forget that it resets when source signals change

### Migration from effect()

If you're using `effect()` to sync state, consider `linkedSignal()`:

```typescript
// ❌ Old way with effect
country = signal('USA');
city = signal('New York');

constructor() {
  effect(() => {
    const c = this.country();
    if (c === 'USA') this.city.set('New York');
    else if (c === 'UK') this.city.set('London');
  });
}

// ✅ New way with linkedSignal
country = signal('USA');
city = linkedSignal(() => 
  this.country() === 'USA' ? 'New York' : 'London'
);
```

### Summary: linkedSignal()

`linkedSignal()` is the perfect tool when you need:
- A value that derives from other signals
- But users should be able to override it
- And it should reset when the source changes

It's like having a smart default that respects user input! 🎯

---

## Summary {#summary}

### What's Next?

Tomorrow we'll dive deeper into components and see how Signals integrate with:
- Component inputs and outputs
- Template syntax
- Component communication
- Advanced patterns

### Practice Makes Perfect

The best way to learn Signals is to use them. Try converting some of your existing code to use Signals. Start small - maybe a counter or a simple form. Then work your way up to more complex state management.

You've got this! 💪

---

## Quick Reference

### Creating Signals
```typescript
count = signal(0);
name = signal('John');
items = signal<string[]>([]);
```

### Reading Signals
```typescript
console.log(count());
```

### Updating Signals
```typescript
count.set(5);
count.update(n => n + 1);
```

### Computed Signals
```typescript
double = computed(() => this.count() * 2);
```

### Effects
```typescript
effect(() => {
  console.log(this.count());
});
```

---

**Total Pages**: 35  
**Reading Time**: 45-60 minutes  
**Difficulty**: Intermediate  

Happy learning! 🚀
