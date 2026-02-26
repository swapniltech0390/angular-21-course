# Day 6: Lecture Notes - Directives & Pipes

## Introduction

Directives and pipes are powerful tools for extending Angular's functionality. Directives modify DOM behavior, while pipes transform data in templates.

## Built-in Directives

### Attribute Directives

**ngClass**:
```typescript
<div [ngClass]="{
  'active': isActive(),
  'disabled': isDisabled(),
  'large': size() === 'large'
}">Content</div>

<div [ngClass]="['class1', 'class2', dynamicClass()]">Content</div>
```

**ngStyle**:
```typescript
<div [ngStyle]="{
  'color': textColor(),
  'font-size': fontSize() + 'px',
  'background-color': bgColor()
}">Styled</div>
```

**ngModel** (FormsModule):
```typescript
<input [(ngModel)]="name" />
```

---

## Custom Attribute Directives

### Basic Directive

```typescript
import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  constructor(private el: ElementRef) {}
  
  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = 'yellow';
  }
  
  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = '';
  }
}

// Usage
<p appHighlight>Hover me!</p>
```

### Directive with Input

```typescript
@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  @Input() appHighlight = 'yellow';
  @Input() defaultColor = 'transparent';
  
  constructor(private el: ElementRef) {}
  
  ngOnInit() {
    this.el.nativeElement.style.backgroundColor = this.defaultColor;
  }
  
  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.backgroundColor = this.appHighlight;
  }
  
  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.backgroundColor = this.defaultColor;
  }
}

// Usage
<p appHighlight="lightblue" defaultColor="#f0f0f0">Hover me!</p>
```

### Using Renderer2

```typescript
@Directive({
  selector: '[appSafeHighlight]',
  standalone: true
})
export class SafeHighlightDirective {
  @Input() highlightColor = 'yellow';
  
  constructor(
    private el: ElementRef,
    private renderer: Renderer2
  ) {}
  
  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(
      this.el.nativeElement,
      'backgroundColor',
      this.highlightColor
    );
  }
  
  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.removeStyle(
      this.el.nativeElement,
      'backgroundColor'
    );
  }
}
```

---

## Structural Directives

### Custom Structural Directive

```typescript
import { Directive, Input, TemplateRef, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[appUnless]',
  standalone: true
})
export class UnlessDirective {
  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef
  ) {}
  
  @Input() set appUnless(condition: boolean) {
    if (!condition) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}

// Usage
<p *appUnless="isHidden()">Visible when isHidden is false</p>
```

### Permission Directive

```typescript
@Directive({
  selector: '[appHasPermission]',
  standalone: true
})
export class HasPermissionDirective {
  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
    private authService: AuthService
  ) {}
  
  @Input() set appHasPermission(permission: string) {
    if (this.authService.hasPermission(permission)) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}

// Usage
<button *appHasPermission="'admin'">Admin Only</button>
```

---

## Built-in Pipes

### Common Pipes

```typescript
// DatePipe
{{ today | date:'short' }}
{{ today | date:'yyyy-MM-dd' }}

// UpperCasePipe / LowerCasePipe
{{ name | uppercase }}
{{ name | lowercase }}

// CurrencyPipe
{{ price | currency:'USD' }}
{{ price | currency:'EUR':'symbol':'1.2-2' }}

// DecimalPipe
{{ number | number:'1.2-2' }}

// PercentPipe
{{ ratio | percent }}

// JsonPipe
{{ object | json }}

// SlicePipe
{{ array | slice:0:5 }}

// AsyncPipe
{{ observable$ | async }}
{{ promise | async }}
```

---

## Custom Pipes

### Basic Pipe

```typescript
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'exponential',
  standalone: true
})
export class ExponentialPipe implements PipeTransform {
  transform(value: number, exponent = 1): number {
    return Math.pow(value, exponent);
  }
}

// Usage
{{ 2 | exponential:3 }}  // 8
```

### Truncate Pipe

```typescript
@Pipe({
  name: 'truncate',
  standalone: true
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 50, trail = '...'): string {
    if (!value) return '';
    return value.length > limit 
      ? value.substring(0, limit) + trail 
      : value;
  }
}

// Usage
{{ longText | truncate:100 }}
{{ longText | truncate:50:'…' }}
```

### Time Ago Pipe

```typescript
@Pipe({
  name: 'timeAgo',
  standalone: true
})
export class TimeAgoPipe implements PipeTransform {
  transform(value: Date | string): string {
    const date = new Date(value);
    const now = new Date();
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);
    
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    return `${Math.floor(seconds / 86400)} days ago`;
  }
}

// Usage
{{ post.createdAt | timeAgo }}
```

### Filter Pipe

```typescript
@Pipe({
  name: 'filter',
  standalone: true,
  pure: false  // Impure pipe
})
export class FilterPipe implements PipeTransform {
  transform<T>(items: T[], searchText: string, key?: keyof T): T[] {
    if (!items || !searchText) return items;
    
    searchText = searchText.toLowerCase();
    
    return items.filter(item => {
      if (key) {
        return String(item[key]).toLowerCase().includes(searchText);
      }
      return JSON.stringify(item).toLowerCase().includes(searchText);
    });
  }
}

// Usage
<div *ngFor="let item of items | filter:searchTerm:'name'">
  {{ item.name }}
</div>
```

---

## Pure vs Impure Pipes

### Pure Pipes (Default)

```typescript
@Pipe({
  name: 'pure',
  standalone: true,
  pure: true  // Default
})
export class PurePipe implements PipeTransform {
  transform(value: any): any {
    console.log('Pure pipe called');
    return value;
  }
}
```

Only runs when:
- Input value reference changes
- Input parameters change

### Impure Pipes

```typescript
@Pipe({
  name: 'impure',
  standalone: true,
  pure: false
})
export class ImpurePipe implements PipeTransform {
  transform(value: any): any {
    console.log('Impure pipe called');
    return value;
  }
}
```

Runs on every change detection cycle - use sparingly!

---

## Advanced Patterns

### Chaining Pipes

```typescript
{{ value | pipe1 | pipe2 | pipe3 }}
{{ date | date:'short' | uppercase }}
{{ price | currency:'USD' | slice:0:10 }}
```

### Async Pipe with Signals

```typescript
@Component({
  template: `
    <div>{{ data$ | async }}</div>
  `
})
export class Component {
  data$ = toObservable(this.dataSignal);
  dataSignal = signal('Hello');
}
```

### Custom Async Handling

```typescript
@Pipe({
  name: 'safeAsync',
  standalone: true
})
export class SafeAsyncPipe implements PipeTransform {
  transform(value: Observable<any> | Promise<any>): Observable<any> {
    return from(value).pipe(
      catchError(error => {
        console.error('Async error:', error);
        return of(null);
      })
    );
  }
}
```

---

## Real-World Examples

### Highlight Search Pipe

```typescript
@Pipe({
  name: 'highlightSearch',
  standalone: true
})
export class HighlightSearchPipe implements PipeTransform {
  transform(text: string, search: string): string {
    if (!search) return text;
    
    const re = new RegExp(search, 'gi');
    return text.replace(re, match => `<mark>${match}</mark>`);
  }
}

// Usage with [innerHTML]
<div [innerHTML]="text | highlightSearch:searchTerm"></div>
```

### Sort Pipe

```typescript
@Pipe({
  name: 'sort',
  standalone: true,
  pure: false
})
export class SortPipe implements PipeTransform {
  transform<T>(
    items: T[], 
    key: keyof T, 
    order: 'asc' | 'desc' = 'asc'
  ): T[] {
    if (!items || !key) return items;
    
    return [...items].sort((a, b) => {
      const aVal = a[key];
      const bVal = b[key];
      
      if (aVal < bVal) return order === 'asc' ? -1 : 1;
      if (aVal > bVal) return order === 'asc' ? 1 : -1;
      return 0;
    });
  }
}

// Usage
<div *ngFor="let item of items | sort:'name':'asc'">
  {{ item.name }}
</div>
```

---

## Best Practices

### 1. Use Renderer2 for DOM Manipulation

```typescript
// ✅ Good - platform safe
this.renderer.setStyle(el, 'color', 'red');

// ❌ Bad - direct DOM access
el.nativeElement.style.color = 'red';
```

### 2. Keep Pipes Pure When Possible

```typescript
// ✅ Good - pure, efficient
@Pipe({ name: 'format', pure: true })

// ❌ Bad - impure, runs often
@Pipe({ name: 'format', pure: false })
```

### 3. Use Standalone Directives/Pipes

```typescript
// ✅ Good - modern approach
@Directive({ standalone: true })
@Pipe({ standalone: true })
```

### 4. Descriptive Selectors

```typescript
// ✅ Good - clear purpose
@Directive({ selector: '[appTooltip]' })

// ❌ Bad - unclear
@Directive({ selector: '[app]' })
```

---

## Summary

- **Attribute Directives** - Modify element appearance/behavior
- **Structural Directives** - Change DOM structure
- **Built-in Pipes** - Transform data in templates
- **Custom Pipes** - Create reusable transformations
- **Pure vs Impure** - Performance considerations
- **Renderer2** - Safe DOM manipulation

Directives and pipes are essential tools for building flexible, reusable Angular applications!

