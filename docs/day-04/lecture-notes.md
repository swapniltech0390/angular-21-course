# Day 4: Lecture Notes - Templates & Control Flow

## Introduction

Angular 21 introduces built-in control flow with @if, @for, and @switch - replacing the old *ngIf, *ngFor, and *ngSwitch directives. These new directives are faster, more intuitive, and don't require importing CommonModule.

## Modern Control Flow

### @if Directive

The new @if syntax is cleaner and more powerful:

```typescript
@Component({
  template: `
    @if (isLoggedIn()) {
      <p>Welcome back!</p>
    }
  `
})
export class AppComponent {
  isLoggedIn = signal(true);
}
```

### @if with @else

```typescript
@if (user()) {
  <p>Hello, {{ user().name }}</p>
} @else {
  <p>Please log in</p>
}
```

### @if with @else if

```typescript
@if (status() === 'loading') {
  <app-spinner />
} @else if (status() === 'error') {
  <app-error [message]="errorMessage()" />
} @else if (status() === 'success') {
  <app-data [data]="data()" />
} @else {
  <p>No data</p>
}
```

### Benefits over *ngIf

1. **No imports needed** - Built into Angular
2. **Better performance** - Optimized compilation
3. **Cleaner syntax** - More readable
4. **Type-safe** - Better TypeScript integration

---

## @for Directive

### Basic Usage

```typescript
@Component({
  template: `
    <ul>
      @for (item of items(); track item.id) {
        <li>{{ item.name }}</li>
      }
    </ul>
  `
})
export class ListComponent {
  items = signal([
    { id: 1, name: 'Item 1' },
    { id: 2, name: 'Item 2' }
  ]);
}
```

### The track Function

**Critical**: Always provide a track function for performance:

```typescript
// ✅ Good - track by unique ID
@for (item of items(); track item.id) {
  <div>{{ item.name }}</div>
}

// ✅ Good - track by index if no ID
@for (item of items(); track $index) {
  <div>{{ item }}</div>
}

// ❌ Bad - no track (will error)
@for (item of items()) {
  <div>{{ item }}</div>
}
```

### @for with @empty

```typescript
@for (item of items(); track item.id) {
  <div class="item">{{ item.name }}</div>
} @empty {
  <p>No items found</p>
}
```

### Loop Variables

```typescript
@for (item of items(); track item.id; let idx = $index; let isFirst = $first; let isLast = $last) {
  <div [class.first]="isFirst" [class.last]="isLast">
    {{ idx + 1 }}. {{ item.name }}
  </div>
}
```

Available variables:
- `$index` - Current index
- `$first` - Is first item
- `$last` - Is last item
- `$even` - Is even index
- `$odd` - Is odd index
- `$count` - Total count

---

## @switch Directive

### Basic Usage

```typescript
@switch (status()) {
  @case ('loading') {
    <app-spinner />
  }
  @case ('error') {
    <app-error />
  }
  @case ('success') {
    <app-content />
  }
  @default {
    <p>Unknown status</p>
  }
}
```

### With Signals

```typescript
@Component({
  template: `
    @switch (userRole()) {
      @case ('admin') {
        <app-admin-panel />
      }
      @case ('user') {
        <app-user-panel />
      }
      @case ('guest') {
        <app-guest-panel />
      }
      @default {
        <p>Invalid role</p>
      }
    }
  `
})
export class DashboardComponent {
  userRole = signal<'admin' | 'user' | 'guest'>('user');
}
```

---

## Template Syntax

### Interpolation

```typescript
<p>{{ message() }}</p>
<p>{{ count() * 2 }}</p>
<p>{{ user().name.toUpperCase() }}</p>
```

### Property Binding

```typescript
<img [src]="imageUrl()" [alt]="imageAlt()">
<button [disabled]="isLoading()">Click</button>
<div [class.active]="isActive()">Content</div>
<div [style.color]="textColor()">Styled</div>
```

### Event Binding

```typescript
<button (click)="handleClick()">Click</button>
<input (input)="onInput($event)">
<form (submit)="onSubmit($event)">
```

### Two-Way Binding

```typescript
<input [(ngModel)]="name">
// Expands to:
<input [ngModel]="name" (ngModelChange)="name = $event">
```

---

## Template Variables

### Basic Usage

```typescript
<input #myInput type="text">
<button (click)="log(myInput.value)">Log Value</button>
```

### With Components

```typescript
<app-child #childRef></app-child>
<button (click)="childRef.someMethod()">Call Child</button>
```

### In Loops

```typescript
@for (item of items(); track item.id) {
  <div #itemDiv>
    {{ item.name }}
    <button (click)="highlight(itemDiv)">Highlight</button>
  </div>
}
```

---

## ng-template

### Basic Usage

```typescript
<ng-template #myTemplate>
  <p>Template content</p>
</ng-template>

<ng-container *ngTemplateOutlet="myTemplate"></ng-container>
```

### With Context

```typescript
<ng-template #userTemplate let-user="user" let-index="index">
  <p>{{ index }}. {{ user.name }}</p>
</ng-template>

<ng-container 
  *ngTemplateOutlet="userTemplate; context: {user: currentUser(), index: 0}">
</ng-container>
```

### Conditional Templates

```typescript
@if (showTemplate1()) {
  <ng-container *ngTemplateOutlet="template1"></ng-container>
} @else {
  <ng-container *ngTemplateOutlet="template2"></ng-container>
}

<ng-template #template1>Content 1</ng-template>
<ng-template #template2>Content 2</ng-template>
```

---

## ng-container

### Grouping Without DOM Element

```typescript
<ng-container>
  <p>Paragraph 1</p>
  <p>Paragraph 2</p>
</ng-container>
// No wrapper div created!
```

### With Control Flow

```typescript
<ng-container>
  @if (condition()) {
    <p>Content 1</p>
    <p>Content 2</p>
  }
</ng-container>
```

---

## ng-content (Projection)

### Basic Projection

```typescript
// Card Component
@Component({
  selector: 'app-card',
  template: `
    <div class="card">
      <ng-content></ng-content>
    </div>
  `
})

// Usage
<app-card>
  <h2>Title</h2>
  <p>Content</p>
</app-card>
```

### Multiple Slots

```typescript
@Component({
  selector: 'app-card',
  template: `
    <div class="card">
      <div class="header">
        <ng-content select="[header]"></ng-content>
      </div>
      <div class="body">
        <ng-content></ng-content>
      </div>
      <div class="footer">
        <ng-content select="[footer]"></ng-content>
      </div>
    </div>
  `
})

// Usage
<app-card>
  <h2 header>Card Title</h2>
  <p>Card body content</p>
  <button footer>Action</button>
</app-card>
```

---

## Real-World Patterns

### Loading States

```typescript
@Component({
  template: `
    @if (loading()) {
      <div class="spinner">Loading...</div>
    } @else if (error()) {
      <div class="error">{{ error() }}</div>
    } @else if (data()) {
      <div class="content">
        @for (item of data(); track item.id) {
          <app-item [item]="item" />
        }
      </div>
    } @else {
      <div class="empty">No data available</div>
    }
  `
})
export class DataViewComponent {
  loading = signal(true);
  error = signal<string | null>(null);
  data = signal<Item[] | null>(null);
}
```

### Pagination

```typescript
@Component({
  template: `
    <div class="items">
      @for (item of paginatedItems(); track item.id) {
        <app-item [item]="item" />
      }
    </div>
    
    <div class="pagination">
      <button 
        (click)="previousPage()"
        [disabled]="currentPage() === 1"
      >
        Previous
      </button>
      
      @for (page of pages(); track page) {
        <button 
          (click)="goToPage(page)"
          [class.active]="page === currentPage()"
        >
          {{ page }}
        </button>
      }
      
      <button 
        (click)="nextPage()"
        [disabled]="currentPage() === totalPages()"
      >
        Next
      </button>
    </div>
  `
})
export class PaginatedListComponent {
  items = signal<Item[]>([]);
  currentPage = signal(1);
  pageSize = 10;
  
  paginatedItems = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.items().slice(start, start + this.pageSize);
  });
  
  totalPages = computed(() => 
    Math.ceil(this.items().length / this.pageSize)
  );
  
  pages = computed(() => 
    Array.from({ length: this.totalPages() }, (_, i) => i + 1)
  );
}
```

### Tabs

```typescript
@Component({
  template: `
    <div class="tabs">
      @for (tab of tabs; track tab.id) {
        <button 
          (click)="activeTab.set(tab.id)"
          [class.active]="activeTab() === tab.id"
        >
          {{ tab.label }}
        </button>
      }
    </div>
    
    <div class="tab-content">
      @switch (activeTab()) {
        @case ('profile') {
          <app-profile />
        }
        @case ('settings') {
          <app-settings />
        }
        @case ('notifications') {
          <app-notifications />
        }
      }
    </div>
  `
})
export class TabsComponent {
  activeTab = signal('profile');
  
  tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'settings', label: 'Settings' },
    { id: 'notifications', label: 'Notifications' }
  ];
}
```

---

## Best Practices

### 1. Always Use track in @for

```typescript
// ✅ Good
@for (item of items(); track item.id) { }

// ❌ Bad - will cause errors
@for (item of items()) { }
```

### 2. Prefer @if over Hidden

```typescript
// ✅ Good - removes from DOM
@if (show()) {
  <expensive-component />
}

// ❌ Bad - keeps in DOM
<expensive-component [hidden]="!show()" />
```

### 3. Use ng-container for Grouping

```typescript
// ✅ Good - no extra DOM
<ng-container>
  @if (condition()) {
    <p>Line 1</p>
    <p>Line 2</p>
  }
</ng-container>

// ❌ Bad - extra div
<div>
  @if (condition()) {
    <p>Line 1</p>
    <p>Line 2</p>
  }
</div>
```

### 4. Use Signals in Templates

```typescript
// ✅ Good - reactive
<p>{{ count() }}</p>

// ❌ Bad - not reactive
<p>{{ count }}</p>
```

---

## Summary

- **@if/@else** - Conditional rendering
- **@for** - List rendering with track
- **@switch/@case** - Multiple conditions
- **ng-template** - Reusable templates
- **ng-container** - Grouping without DOM
- **ng-content** - Content projection
- **Template variables** - Local references

Modern control flow is faster, cleaner, and more intuitive than the old directives!

