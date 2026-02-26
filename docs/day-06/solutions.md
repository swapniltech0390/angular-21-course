# Day 6: Exercise Solutions - Directives & Pipes ✅

## Exercise 1: Highlight Directive

```typescript
@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {
  @Input() appHighlight = 'yellow';
  
  constructor(private el: ElementRef, private renderer: Renderer2) {}
  
  @HostListener('mouseenter') onEnter() {
    this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', this.appHighlight);
  }
  
  @HostListener('mouseleave') onLeave() {
    this.renderer.removeStyle(this.el.nativeElement, 'backgroundColor');
  }
}

// Usage
<p appHighlight="lightblue">Hover me!</p>
```

## Exercise 2: Custom Pipes

```typescript
// Currency Formatter
@Pipe({ name: 'customCurrency', standalone: true })
export class CustomCurrencyPipe implements PipeTransform {
  transform(value: number, currency = 'USD'): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency
    }).format(value);
  }
}

// Time Ago
@Pipe({ name: 'timeAgo', standalone: true })
export class TimeAgoPipe implements PipeTransform {
  transform(value: Date | string): string {
    const date = new Date(value);
    const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
    
    if (seconds < 60) return 'just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
    return `${Math.floor(seconds / 86400)}d ago`;
  }
}

// Truncate
@Pipe({ name: 'truncate', standalone: true })
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit = 50): string {
    return value.length > limit ? value.substring(0, limit) + '...' : value;
  }
}

// Filter
@Pipe({ name: 'filter', standalone: true, pure: false })
export class FilterPipe implements PipeTransform {
  transform<T>(items: T[], searchText: string, key?: keyof T): T[] {
    if (!searchText) return items;
    searchText = searchText.toLowerCase();
    return items.filter(item => {
      const value = key ? String(item[key]) : JSON.stringify(item);
      return value.toLowerCase().includes(searchText);
    });
  }
}
```

## Exercise 3: Permission Directive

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
  
  @Input() set appHasPermissionElse(templateRef: TemplateRef<any>) {
    // Handle else template
  }
}

// Usage
<button *appHasPermission="'admin'">Admin Only</button>
<div *appHasPermission="'edit'; else noAccess">Edit Content</div>
<ng-template #noAccess>No Access</ng-template>
```

## Summary
- Attribute directives with HostListener
- Structural directives with TemplateRef
- Custom pipes for data transformation
- Pure vs impure pipes
- Renderer2 for safe DOM manipulation

