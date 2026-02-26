# Day 8: Exercise Solutions - Routing & Navigation ✅

## Exercise 1: Basic Routing
```typescript
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', component: NotFoundComponent }
];

@Component({
  template: `
    <nav>
      <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
      <a routerLink="/about" routerLinkActive="active">About</a>
      <a routerLink="/contact" routerLinkActive="active">Contact</a>
    </nav>
    <router-outlet />
  `
})
export class AppComponent {}
```

## Exercise 2: Route Parameters
```typescript
export const routes: Routes = [
  { path: 'blog', component: BlogListComponent },
  { path: 'blog/:id', component: BlogDetailComponent },
  { path: '**', component: NotFoundComponent }
];

@Component({
  template: `<div>{{ post() | json }}</div>`
})
export class BlogDetailComponent {
  route = inject(ActivatedRoute);
  postId = toSignal(this.route.params.pipe(map(p => p['id'])));
  post = computed(() => this.loadPost(this.postId()));
}

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.isAuthenticated() || inject(Router).createUrlTree(['/login']);
};
```

## Exercise 3: Lazy Loading
```typescript
export const routes: Routes = [
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.routes').then(m => m.ADMIN_ROUTES),
    canActivate: [authGuard]
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./dashboard/dashboard.component').then(m => m.DashboardComponent)
  }
];

// Preloading strategy
bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes, withPreloading(PreloadAllModules))
  ]
});
```

## Summary
- Route configuration
- RouterLink and navigation
- Route parameters and query params
- Route guards
- Lazy loading
- Preloading strategies

