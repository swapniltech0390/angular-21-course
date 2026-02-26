# Day 7: Exercise Solutions - Services & DI ✅

## Exercise 1: Logger Service

```typescript
@Injectable({ providedIn: 'root' })
export class LoggerService {
  private logLevel = signal<'log' | 'warn' | 'error'>('log');
  
  log(message: string) {
    if (this.shouldLog('log')) {
      console.log(`[${this.timestamp()}] LOG: ${message}`);
    }
  }
  
  warn(message: string) {
    if (this.shouldLog('warn')) {
      console.warn(`[${this.timestamp()}] WARN: ${message}`);
    }
  }
  
  error(message: string) {
    if (this.shouldLog('error')) {
      console.error(`[${this.timestamp()}] ERROR: ${message}`);
    }
  }
  
  setLogLevel(level: 'log' | 'warn' | 'error') {
    this.logLevel.set(level);
  }
  
  private timestamp(): string {
    return new Date().toISOString();
  }
  
  private shouldLog(level: string): boolean {
    const levels = ['log', 'warn', 'error'];
    return levels.indexOf(level) >= levels.indexOf(this.logLevel());
  }
}
```

## Exercise 2: Data Service with Caching

```typescript
@Injectable({ providedIn: 'root' })
export class CachedDataService {
  private http = inject(HttpClient);
  private cache = new Map<string, { data: any; timestamp: number }>();
  private cacheDuration = 5 * 60 * 1000; // 5 minutes
  
  getData<T>(url: string): Observable<T> {
    const cached = this.cache.get(url);
    
    if (cached && Date.now() - cached.timestamp < this.cacheDuration) {
      return of(cached.data);
    }
    
    return this.http.get<T>(url).pipe(
      tap(data => {
        this.cache.set(url, { data, timestamp: Date.now() });
      }),
      catchError(error => {
        console.error('Error fetching data:', error);
        return throwError(() => error);
      })
    );
  }
  
  clearCache(url?: string) {
    if (url) {
      this.cache.delete(url);
    } else {
      this.cache.clear();
    }
  }
}
```

## Exercise 3: Multi-Level DI

```typescript
// Root-level service
@Injectable({ providedIn: 'root' })
export class GlobalConfigService {
  config = signal({ apiUrl: 'https://api.example.com' });
}

// Component-level service
@Injectable()
export class LocalStateService {
  private state = signal<any>({});
  readonly state$ = this.state.asReadonly();
  
  updateState(updates: any) {
    this.state.update(s => ({ ...s, ...updates }));
  }
}

// Component with local service
@Component({
  selector: 'app-local',
  providers: [LocalStateService], // New instance per component
  template: `<p>Local state: {{ localState.state$() | json }}</p>`
})
export class LocalComponent {
  globalConfig = inject(GlobalConfigService); // Singleton
  localState = inject(LocalStateService); // Component instance
}

// Injection token
export const API_URL = new InjectionToken<string>('api.url');

// Factory provider
export function apiServiceFactory(config: GlobalConfigService) {
  return new ApiService(config.config().apiUrl);
}

@Component({
  providers: [
    { provide: API_URL, useValue: 'https://api.example.com' },
    { provide: ApiService, useFactory: apiServiceFactory, deps: [GlobalConfigService] }
  ]
})
export class AppComponent {}
```

## Summary
- providedIn: 'root' for singletons
- Component-level providers for instances
- Injection tokens for non-class dependencies
- Factory providers for complex initialization
- Service hierarchies and scoping

