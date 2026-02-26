# Day 3: Q&A - Component Communication 🤔

## Q1: What's the difference between @Input() and input()?

**A**: `@Input()` is the traditional decorator approach, while `input()` is the new signal-based approach in Angular 21.

```typescript
// Traditional
@Input() name = '';

// Signal-based (Angular 21)
name = input<string>('');
```

Signal inputs are reactive and can be used in computed signals automatically.

## Q2: When should I use @Output() vs a shared service?

**A**: Use `@Output()` for direct parent-child communication. Use a service when:
- Multiple unrelated components need the data
- The relationship isn't parent-child
- You need global state

## Q3: Can I modify an @Input() property?

**A**: You can, but you shouldn't! It breaks the unidirectional data flow. Instead, emit an event to the parent.

## Q4: What's ViewChild used for?

**A**: To access child component instances or DOM elements from the parent component.

```typescript
@ViewChild('childRef') child!: ChildComponent;

ngAfterViewInit() {
  this.child.someMethod();
}
```

## Q5: When does ngAfterViewInit run?

**A**: After the component's view (and child views) have been initialized. This is when ViewChild queries are available.

## Q6: How do I pass data to a grandchild component?

**A**: Either pass through the middle component, or use a shared service. Avoid prop drilling for deep hierarchies.

## Q7: Can computed signals use input signals?

**A**: Yes! That's one of the main benefits of signal inputs.

```typescript
name = input<string>('');
greeting = computed(() => `Hello, ${this.name()}!`);
```

## Q8: What's the difference between ViewChild and ContentChild?

**A**: ViewChild queries the component's own template. ContentChild queries projected content (ng-content).

## Q9: How do I create two-way binding?

**A**: Use matching Input/Output with "Change" suffix:

```typescript
@Input() value = 0;
@Output() valueChange = new EventEmitter<number>();

// Usage: [(value)]="count"
```

## Q10: Should I use EventEmitter or Subject for outputs?

**A**: Always use EventEmitter for @Output(). Subject is for services.

