# Day 8: Lecture Notes - Routing & Navigation

## Router Setup

```typescript
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', component: NotFoundComponent }
];

// main.ts
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes)
  ]
});
```

## Navigation

```typescript
// Template
<a routerLink="/">Home</a>
<a routerLink="/about">About</a>
<a [routerLink]="['/user', userId]">User</a>

// Component
export class NavComponent {
  router = inject(Router);
  
  goToAbout() {
    this.router.navigate(['/about']);
  }
  
  goToUser(id: number) {
    this.router.navigate(['/user', id]);
  }
}
```

## Route Parameters

```typescript
// Route
{ path: 'user/:id', component: UserComponent }

// Component
export class UserComponent {
  route = inject(ActivatedRoute);
  
  userId = signal<number>(0);
  
  ngOnInit() {
    this.route.params.subscribe(params => {
      this.userId.set(+params['id']);
    });
    
    // Or with signals
    this.userId.set(+this.route.snapshot.params['id']);
  }
}
```

## Query Parameters

```typescript
// Navigate with query params
this.router.navigate(['/search'], {
  queryParams: { q: 'angular', page: 1 }
});

// Read query params
this.route.queryParams.subscribe(params => {
  const query = params['q'];
  const page = params['page'];
});
```

## Child Routes

```typescript
const routes: Routes = [
  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      { path: 'overview', component: OverviewComponent },
      { path: 'stats', component: StatsComponent },
      { path: '', redirectTo: 'overview', pathMatch: 'full' }
    ]
  }
];
```

## Route Guards

```typescript
// Functional guard
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  
  if (authService.isAuthenticated()) {
    return true;
  }
  
  return router.createUrlTree(['/login']);
};

// Usage
{
  path: 'admin',
  component: AdminComponent,
  canActivate: [authGuard]
}
```

## Lazy Loading

```typescript
const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes')
      .then(m => m.ADMIN_ROUTES)
  }
];
```

## Route Resolvers

```typescript
export const userResolver: ResolveFn<User> = (route) => {
  const userService = inject(UserService);
  const id = route.params['id'];
  return userService.getUser(id);
};

// Usage
{
  path: 'user/:id',
  component: UserComponent,
  resolve: { user: userResolver }
}
```

## Summary

- **Routes** - Define navigation structure
- **RouterLink** - Template navigation
- **Router** - Programmatic navigation
- **Parameters** - Route and query params
- **Guards** - Protect routes
- **Lazy Loading** - Load on demand
- **Resolvers** - Pre-fetch data

