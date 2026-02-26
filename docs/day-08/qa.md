# Day 8: Q&A - Routing & Navigation 🤔

## Q1: How do I set up routing?

**A**: Import RouterModule and define routes array.

## Q2: What's the difference between routerLink and href?

**A**: routerLink is for SPA navigation (no page reload), href causes full reload.

## Q3: How do I get route parameters?

**A**: Use ActivatedRoute service: `route.params` or `route.paramMap`.

## Q4: What are route guards?

**A**: Functions that control navigation (canActivate, canDeactivate, etc.).

## Q5: How does lazy loading work?

**A**: Loads modules on-demand using loadChildren.

## Q6: What's a route resolver?

**A**: Pre-fetches data before activating a route.

## Q7: Can I have nested routes?

**A**: Yes! Use children array in route config.

## Q8: How do I navigate programmatically?

**A**: Use Router service: `router.navigate(['/path'])`.

## Q9: What's RouterOutlet?

**A**: Placeholder where routed components are displayed.

## Q10: How do I handle 404 pages?

**A**: Use wildcard route: `{ path: '**', component: NotFoundComponent }`

