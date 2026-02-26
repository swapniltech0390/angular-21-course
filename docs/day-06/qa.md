# Day 6: Q&A - Directives & Pipes 🤔

## Q1: What's the difference between attribute and structural directives?

**A**: Attribute directives change appearance/behavior (ngClass). Structural directives change DOM structure (*ngIf).

## Q2: How do I create a custom directive?

**A**: Use @Directive decorator and HostListener/HostBinding.

## Q3: What are pure vs impure pipes?

**A**: Pure pipes only run when input reference changes. Impure pipes run on every change detection.

## Q4: Can I pass parameters to pipes?

**A**: Yes! `value | myPipe:param1:param2`

## Q5: When should I use a directive vs a component?

**A**: Use directives for behavior, components for UI with templates.

## Q6: What's HostListener?

**A**: Listens to events on the host element.

## Q7: Can pipes be async?

**A**: Use the async pipe for observables/promises.

## Q8: How do I make a directive reusable?

**A**: Use @Input() for configuration and keep it focused.

## Q9: What's the difference between Renderer2 and direct DOM manipulation?

**A**: Renderer2 is platform-safe and works with SSR.

## Q10: Can I chain pipes?

**A**: Yes! `value | pipe1 | pipe2 | pipe3`

