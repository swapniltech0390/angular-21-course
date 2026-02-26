# Day 4: Q&A - Templates & Control Flow 🤔

## Q1: What's the difference between @if and *ngIf?

**A**: `@if` is the new built-in control flow (Angular 17+), while `*ngIf` is the old structural directive. `@if` is faster and doesn't require CommonModule.

## Q2: Do I need to import anything to use @if, @for, @switch?

**A**: No! They're built into Angular and available everywhere.

## Q3: What's the track function in @for?

**A**: It helps Angular identify items for efficient updates:
```typescript
@for (item of items; track item.id) { }
```

## Q4: Can I use @if with @else?

**A**: Yes!
```typescript
@if (condition) {
  <p>True</p>
} @else {
  <p>False</p>
}
```

## Q5: What's ng-container used for?

**A**: A logical container that doesn't create a DOM element. Useful for grouping without extra markup.

## Q6: When should I use ng-template?

**A**: For reusable template fragments, lazy rendering, or structural directives.

## Q7: What are template variables?

**A**: Local references in templates using #:
```html
<input #myInput>
<button (click)="log(myInput.value)">Log</button>
```

## Q8: Can I nest @for loops?

**A**: Yes! Just like regular loops.

## Q9: What's @switch used for?

**A**: Multiple conditional branches:
```typescript
@switch (status) {
  @case ('loading') { <spinner/> }
  @case ('error') { <error/> }
  @default { <content/> }
}
```

## Q10: Is @for faster than *ngFor?

**A**: Yes, it's optimized and doesn't require zone.js.

