# Day 14: Exercise Solutions - Performance & Best Practices ✅

## Exercise 1: OnPush Optimization
```typescript
@Component({
  selector: 'app-optimized-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (item of items(); track item.id) {
      <app-item [item]="item" />
    }
  `
})
export class OptimizedListComponent {
  items = signal<Item[]>([]);
  
  addItem(item: Item) {
    // Immutable update triggers change detection
    this.items.update(items => [...items, item]);
  }
  
  updateItem(id: number, updates: Partial<Item>) {
    // Immutable update
    this.items.update(items =>
      items.map(i => i.id === id ? { ...i, ...updates } : i)
    );
  }
}

// Measure performance
@Component({
  template: `
    <p>Render count: {{ renderCount }}</p>
    <button (click)="addItem()">Add Item</button>
  `
})
export class PerformanceTestComponent {
  renderCount = 0;
  items = signal<Item[]>([]);
  
  ngDoCheck() {
    this.renderCount++;
    console.log('Component checked:', this.renderCount);
  }
  
  addItem() {
    this.items.update(items => [...items, { id: Date.now(), name: 'Item' }]);
  }
}
```

## Exercise 2: Lazy Loading
```typescript
// Route configuration with lazy loading
export const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes'),
    canActivate: [authGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.component')
      .then(m => m.DashboardComponent)
  },
  {
    path: 'reports',
    loadChildren: () => import('./reports/reports.routes')
  }
];

// Preloading strategy
export class CustomPreloadingStrategy implements PreloadingStrategy {
  preload(route: Route, load: () => Observable<any>): Observable<any> {
    // Preload routes with data.preload = true
    return route.data?.['preload'] ? load() : of(null);
  }
}

// Usage
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes, 
      withPreloading(CustomPreloadingStrategy)
    )
  ]
});

// Bundle analysis
// Run: ng build --stats-json
// Then: npx webpack-bundle-analyzer dist/stats.json
```

## Exercise 3: Performance Audit
```typescript
// Performance monitoring service
@Injectable({ providedIn: 'root' })
export class PerformanceService {
  measureComponentRender(componentName: string) {
    performance.mark(`${componentName}-start`);
    
    return () => {
      performance.mark(`${componentName}-end`);
      performance.measure(
        componentName,
        `${componentName}-start`,
        `${componentName}-end`
      );
      
      const measure = performance.getEntriesByName(componentName)[0];
      console.log(`${componentName} render time:`, measure.duration, 'ms');
    };
  }
}

// Usage in component
@Component({
  selector: 'app-monitored'
})
export class MonitoredComponent {
  private perf = inject(PerformanceService);
  
  ngOnInit() {
    const end = this.perf.measureComponentRender('MonitoredComponent');
    // Component logic
    end();
  }
}

// Memory leak detection
@Component({
  selector: 'app-leak-free'
})
export class LeakFreeComponent implements OnDestroy {
  private subscription = new Subscription();
  
  ngOnInit() {
    // Add subscriptions
    this.subscription.add(
      this.dataService.data$.subscribe(data => {
        // Handle data
      })
    );
  }
  
  ngOnDestroy() {
    // Clean up
    this.subscription.unsubscribe();
  }
}

// Or use signals (automatic cleanup)
@Component({
  selector: 'app-signal-based'
})
export class SignalBasedComponent {
  data = toSignal(this.dataService.data$);
  // No manual cleanup needed!
}

// Production optimizations
// angular.json
{
  "configurations": {
    "production": {
      "optimization": true,
      "outputHashing": "all",
      "sourceMap": false,
      "namedChunks": false,
      "aot": true,
      "extractLicenses": true,
      "buildOptimizer": true,
      "budgets": [
        {
          "type": "initial",
          "maximumWarning": "500kb",
          "maximumError": "1mb"
        }
      ]
    }
  }
}
```

## Summary
- OnPush change detection with signals
- Lazy loading routes and components
- Bundle size optimization
- Performance monitoring
- Memory leak prevention
- Production build optimization
- TrackBy functions
- Virtual scrolling for long lists

