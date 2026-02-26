# Day 14: Lecture Notes - Performance & Best Practices

## 🆕 Zoneless Angular - The Future is Here! {#zoneless}

### What is Zoneless Angular?

**DEFAULT in Angular 21!** 🎉

Angular 21 makes zoneless change detection the default. This is HUGE for performance! But what does it mean?

### The Old Way: Zone.js

Traditionally, Angular used Zone.js to detect changes. Zone.js monkey-patches browser APIs to know when something happens:

```typescript
// Zone.js intercepts these:
setTimeout(() => {})
addEventListener('click', () => {})
Promise.then(() => {})
XMLHttpRequest.send()
```

Every time one of these runs, Zone.js tells Angular "hey, something happened, check for changes!" This works, but:
- ❌ Adds ~50KB to your bundle
- ❌ Checks the entire component tree (even if nothing changed)
- ❌ Can cause performance issues in large apps
- ❌ Monkey-patching can cause issues with third-party libraries

### The New Way: Zoneless with Signals

With Signals, Angular knows EXACTLY what changed and where. No need for Zone.js!

```typescript
// Angular 21 - Zoneless by default!
import { bootstrapApplication } from '@angular/platform-browser';
import { provideExperimentalZonelessChangeDetection } from '@angular/core';

bootstrapApplication(AppComponent, {
  providers: [
    provideExperimentalZonelessChangeDetection()
  ]
});
```

### Why Zoneless is Better

**Performance Benefits**:
- ✅ ~50KB smaller bundle (no Zone.js)
- ✅ Faster change detection (only checks what changed)
- ✅ Better runtime performance
- ✅ More predictable behavior

**Developer Experience**:
- ✅ Easier to debug (no magic monkey-patching)
- ✅ Better compatibility with third-party libraries
- ✅ Clearer mental model (explicit reactivity)

### How Zoneless Works

With Signals, Angular tracks dependencies automatically:

```typescript
@Component({
  selector: 'app-counter',
  template: `
    <p>Count: {{ count() }}</p>
    <button (click)="increment()">+1</button>
  `
})
export class CounterComponent {
  count = signal(0);
  
  increment() {
    this.count.update(n => n + 1);
    // Angular knows count changed and updates ONLY this component!
  }
}
```

**What happens**:
1. Template reads `count()` - Angular tracks this dependency
2. User clicks button
3. `count` signal updates
4. Angular updates ONLY the `<p>` element that depends on `count`
5. No full component tree check!

### Migrating to Zoneless

If you have an existing Angular app, here's how to migrate:

#### Step 1: Enable Zoneless

```typescript
// main.ts
import { provideExperimentalZonelessChangeDetection } from '@angular/core';

bootstrapApplication(AppComponent, {
  providers: [
    provideExperimentalZonelessChangeDetection()
  ]
});
```

#### Step 2: Convert to Signals

```typescript
// ❌ Before: Zone.js detects this
export class OldComponent {
  count = 0;
  
  increment() {
    this.count++;  // Zone.js triggers change detection
  }
}

// ✅ After: Signals handle reactivity
export class NewComponent {
  count = signal(0);
  
  increment() {
    this.count.update(n => n + 1);  // Signal triggers update
  }
}
```

#### Step 3: Handle Async Operations

```typescript
// ❌ Before: Zone.js detects async
export class OldComponent {
  data: any;
  
  async loadData() {
    this.data = await fetch('/api/data').then(r => r.json());
    // Zone.js triggers change detection automatically
  }
}

// ✅ After: Use signals for async
export class NewComponent {
  data = signal<any>(null);
  
  async loadData() {
    const result = await fetch('/api/data').then(r => r.json());
    this.data.set(result);  // Signal triggers update
  }
}
```

#### Step 4: Replace ChangeDetectorRef

```typescript
// ❌ Before: Manual change detection
export class OldComponent {
  private cdr = inject(ChangeDetectorRef);
  
  updateData() {
    this.data = newValue;
    this.cdr.markForCheck();  // Manually trigger
  }
}

// ✅ After: Signals handle it
export class NewComponent {
  data = signal(newValue);
  
  updateData() {
    this.data.set(newValue);  // Automatic update
  }
}
```

### Zoneless Best Practices

**DO**:
- ✅ Use Signals for all component state
- ✅ Use `computed()` for derived values
- ✅ Use `effect()` for side effects
- ✅ Use Signal-based forms (Day 9)
- ✅ Use Resource API for HTTP (Day 11)

**DON'T**:
- ❌ Mix Zone.js and Zoneless (choose one)
- ❌ Rely on automatic change detection for non-signal properties
- ❌ Use `ChangeDetectorRef` (not needed with Signals)
- ❌ Forget to update signals when data changes

### Real-World Example: Before & After

```typescript
// ❌ BEFORE: Zone.js + OnPush
@Component({
  selector: 'app-user-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div>
      @if (loading) {
        <p>Loading...</p>
      } @else {
        @for (user of users; track user.id) {
          <div>{{ user.name }}</div>
        }
      }
    </div>
  `
})
export class OldUserListComponent {
  private cdr = inject(ChangeDetectorRef);
  
  users: User[] = [];
  loading = false;
  
  async loadUsers() {
    this.loading = true;
    this.cdr.markForCheck();
    
    this.users = await fetch('/api/users').then(r => r.json());
    this.loading = false;
    this.cdr.markForCheck();
  }
}

// ✅ AFTER: Zoneless + Signals
@Component({
  selector: 'app-user-list',
  template: `
    <div>
      @if (loading()) {
        <p>Loading...</p>
      } @else {
        @for (user of users(); track user.id) {
          <div>{{ user.name }}</div>
        }
      }
    </div>
  `
})
export class NewUserListComponent {
  users = signal<User[]>([]);
  loading = signal(false);
  
  async loadUsers() {
    this.loading.set(true);
    
    const data = await fetch('/api/users').then(r => r.json());
    this.users.set(data);
    this.loading.set(false);
  }
}
```

**Benefits**:
- No `ChangeDetectorRef` needed
- No `markForCheck()` calls
- Cleaner, more readable code
- Better performance
- Smaller bundle size

### Zoneless + Resource API = Perfect Match

```typescript
// ✅ BEST: Zoneless + Resource API
@Component({
  selector: 'app-user-list',
  template: `
    <div>
      @if (users.isLoading()) {
        <p>Loading...</p>
      } @else if (users.error()) {
        <p>Error: {{ users.error()?.message }}</p>
      } @else {
        @for (user of users.value(); track user.id) {
          <div>{{ user.name }}</div>
        }
      }
    </div>
  `
})
export class BestUserListComponent {
  private http = inject(HttpClient);
  
  users = resource({
    loader: () => this.http.get<User[]>('/api/users')
  });
}
```

**Why this is perfect**:
- Resource API handles loading/error states
- Signals provide reactivity
- Zoneless provides performance
- Minimal boilerplate
- Maximum clarity

### Performance Comparison

Let's look at real numbers:

| Metric | Zone.js | Zoneless + Signals |
|--------|---------|-------------------|
| Bundle Size | +50KB | ✅ -50KB |
| Change Detection | Full tree | ✅ Targeted |
| Initial Load | Slower | ✅ Faster |
| Runtime Performance | Good | ✅ Excellent |
| Memory Usage | Higher | ✅ Lower |
| Debugging | Complex | ✅ Simple |

### Common Pitfalls

#### Pitfall 1: Forgetting to Update Signals

```typescript
// ❌ Wrong: Property won't trigger updates
count = signal(0);

increment() {
  this.count() + 1;  // This does nothing!
}

// ✅ Right: Update the signal
increment() {
  this.count.update(n => n + 1);
}
```

#### Pitfall 2: Mixing Patterns

```typescript
// ❌ Wrong: Mixing signals and regular properties
count = signal(0);
name = 'John';  // This won't trigger updates!

// ✅ Right: Use signals consistently
count = signal(0);
name = signal('John');
```

#### Pitfall 3: Not Using Computed

```typescript
// ❌ Wrong: Getter in zoneless (won't update reliably)
get total() {
  return this.items().reduce((sum, item) => sum + item.price, 0);
}

// ✅ Right: Use computed
total = computed(() => 
  this.items().reduce((sum, item) => sum + item.price, 0)
);
```

### Zoneless Checklist

Before going zoneless, ensure:
- ✅ All component state uses Signals
- ✅ All derived values use `computed()`
- ✅ All side effects use `effect()`
- ✅ Forms use Signal-based forms
- ✅ HTTP uses Resource API or signals
- ✅ No `ChangeDetectorRef` usage
- ✅ No reliance on Zone.js change detection

### The Future is Zoneless

Angular 21 makes zoneless the default because:
- Signals provide better reactivity
- Performance is significantly better
- Code is cleaner and more maintainable
- Bundle sizes are smaller
- Developer experience is improved

If you're starting a new Angular 21 project, go zoneless from day one. You'll never look back! 🚀

---

## OnPush Change Detection

**Note**: With Zoneless + Signals, OnPush is less critical, but still useful for optimization:

```typescript
@Component({
  selector: 'app-optimized',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p>{{ data() }}</p>
  `
})
export class OptimizedComponent {
  data = signal('Hello');
  
  // With OnPush + Signals, only updates when signal changes
}
```

## Lazy Loading

```typescript
// Route-level lazy loading
const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes')
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.component')
      .then(m => m.DashboardComponent)
  }
];
```

## TrackBy Functions

```typescript
@Component({
  template: `
    @for (item of items(); track trackById($index, item)) {
      <div>{{ item.name }}</div>
    }
  `
})
export class ListComponent {
  items = signal<Item[]>([]);
  
  trackById(index: number, item: Item): number {
    return item.id;
  }
}
```

## Virtual Scrolling

```typescript
import { CdkVirtualScrollViewport } from '@angular/cdk/scrolling';

@Component({
  template: `
    <cdk-virtual-scroll-viewport itemSize="50" class="viewport">
      @for (item of items(); track item.id) {
        <div class="item">{{ item.name }}</div>
      }
    </cdk-virtual-scroll-viewport>
  `
})
```

## Memoization

```typescript
export class ExpensiveComponent {
  data = signal<Data[]>([]);
  
  // Computed signals are automatically memoized
  expensiveCalculation = computed(() => {
    console.log('Computing...');
    return this.data().reduce((sum, item) => sum + item.value, 0);
  });
  
  // Called multiple times, but only computes once
  ngOnInit() {
    console.log(this.expensiveCalculation()); // Computes
    console.log(this.expensiveCalculation()); // Cached
    console.log(this.expensiveCalculation()); // Cached
  }
}
```

## Bundle Optimization

```bash
# Analyze bundle
ng build --stats-json
npx webpack-bundle-analyzer dist/stats.json

# Production build
ng build --configuration=production
```

## Preloading Strategy

```typescript
import { PreloadAllModules } from '@angular/router';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes, 
      withPreloading(PreloadAllModules)
    )
  ]
});
```

## Image Optimization

```typescript
import { NgOptimizedImage } from '@angular/common';

@Component({
  imports: [NgOptimizedImage],
  template: `
    <img ngSrc="hero.jpg" width="400" height="300" priority>
  `
})
```

## Best Practices

### 1. Use Signals

```typescript
// ✅ Good - reactive and efficient
count = signal(0);

// ❌ Bad - requires Zone.js
count = 0;
```

### 2. OnPush with Signals

```typescript
// ✅ Good - optimal performance
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
```

### 3. Lazy Load Routes

```typescript
// ✅ Good - smaller initial bundle
loadChildren: () => import('./feature/routes')

// ❌ Bad - everything in main bundle
import { FeatureModule } from './feature/feature.module';
```

### 4. Unsubscribe

```typescript
// ✅ Good - no memory leaks
subscription = this.data$.subscribe();
ngOnDestroy() {
  this.subscription.unsubscribe();
}

// ✅ Better - automatic cleanup
data = toSignal(this.data$);
```

### 5. Pure Pipes

```typescript
// ✅ Good - efficient
@Pipe({ name: 'format', pure: true })

// ❌ Bad - runs on every change
@Pipe({ name: 'format', pure: false })
```

## Performance Checklist

- ✅ Use OnPush change detection
- ✅ Implement lazy loading
- ✅ Use trackBy in loops
- ✅ Optimize images
- ✅ Minimize bundle size
- ✅ Use virtual scrolling for long lists
- ✅ Memoize expensive calculations
- ✅ Unsubscribe from observables
- ✅ Use pure pipes
- ✅ Enable production mode

## Summary

- **Zoneless** - NEW! Default in Angular 21, better performance
- **Signals** - Fine-grained reactivity, perfect for zoneless
- **OnPush** - Optimize change detection (less critical with zoneless)
- **Lazy Loading** - Load on demand
- **TrackBy** - Efficient list rendering
- **Bundle Optimization** - Smaller bundles
- **Best Practices** - Production-ready code

