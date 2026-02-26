# Day 1: Q&A

## TypeScript Questions

### Q1: Why TypeScript instead of JavaScript?

**A:** TypeScript provides:
- Type safety (catch errors at compile-time)
- Better IDE support (autocomplete, refactoring)
- Self-documenting code
- Easier refactoring
- Angular requirement

### Q2: What's the difference between interface and type?

**A:** 
- **Interfaces**: For object shapes, can be extended
- **Type aliases**: For any type, more flexible

Use interfaces for objects, types for unions/primitives.

### Q3: What does `?` mean?

**A:** Makes a property optional:
```typescript
interface User {
  name: string;   // Required
  age?: number;   // Optional
}
```

### Q4: any vs unknown?

**A:**
- `any`: No type checking (avoid!)
- `unknown`: Type-safe, must check type first

Prefer `unknown` over `any`.

---

## Angular Basics

### Q5: What is a component?

**A:** A component is a building block with:
1. TypeScript class (logic)
2. HTML template (structure)
3. CSS styles (appearance)
4. Metadata (@Component decorator)

### Q6: What does standalone: true mean?

**A:** Component doesn't need NgModule. Angular 21 default.

Benefits:
- Simpler architecture
- Better tree-shaking
- Faster compilation

### Q7: Difference between {{ }}, [ ], and ( )?

**A:**
- `{{ }}`: Interpolation (display data)
- `[ ]`: Property binding (set properties)
- `( )`: Event binding (handle events)
- `[( )]`: Two-way binding

### Q8: Why @if instead of *ngIf?

**A:** Angular 21 new syntax:
- More readable
- Better TypeScript integration
- No ng-template needed
- Looks like regular code

Always use `@if`, `@for`, `@switch` in Angular 21.

### Q9: template vs templateUrl?

**A:**
- `template`: Inline (< 10 lines)
- `templateUrl`: External file (> 10 lines)

Use templateUrl for most components.

### Q10: How to generate components?

**A:**
```bash
ng generate component my-component
# or
ng g c my-component
```

---

## Component Lifecycle

### Q11: constructor vs ngOnInit?

**A:**
- **Constructor**: Dependency injection only
- **ngOnInit**: Initialization logic

Rule: Constructor for DI, ngOnInit for everything else.

### Q12: Do I need to unsubscribe?

**A:**
- **YES**: Manual subscriptions
- **NO**: Async pipe (recommended)
- **NO**: HTTP requests (auto-complete)

Best practice: Use async pipe.

---

## Styling

### Q13: Are component styles global?

**A:** No, they're scoped by default. Angular adds unique attributes to prevent conflicts.

### Q14: Where for global styles?

**A:** `src/styles.css` for global styles.

---

## Troubleshooting

### Q15: Component not displaying?

**A:** Check:
1. Imported in parent component
2. Correct selector
3. Added to template
4. No compilation errors

### Q16: "Can't bind to ngModel"?

**A:** Import FormsModule:
```typescript
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule]
})
```

### Q17: Changes not showing?

**A:**
1. Save file (Ctrl+S)
2. Check terminal for errors
3. Hard refresh (Ctrl+Shift+R)
4. Restart ng serve

---

## Best Practices

### Q18: Inline or external templates?

**A:**
- **Inline**: < 10 lines
- **External**: > 10 lines

External is better for maintenance.

### Q19: Component naming?

**A:**
- **Files**: `user-profile.component.ts` (kebab-case)
- **Classes**: `UserProfileComponent` (PascalCase)
- **Selectors**: `app-user-profile` (prefix + kebab-case)

### Q20: When to create new component?

**A:** Create when:
- ✅ Reusable UI piece
- ✅ Complex section
- ✅ Separate concern
- ✅ Component too large (> 200 lines)

Don't over-engineer simple elements.

---

**Still have questions?** Check troubleshooting guide or official docs.
