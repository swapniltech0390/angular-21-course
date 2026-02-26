# Day 5: Q&A - Styling & CSS 🤔

## Q1: What's ViewEncapsulation?

**A**: Controls how styles are scoped to components. Options: Emulated (default), None, ShadowDom.

## Q2: How do I create a theme?

**A**: Use CSS custom properties (variables):
```css
:root {
  --primary-color: #007bff;
}
```

## Q3: Can I use SCSS in Angular?

**A**: Yes! Configure in angular.json or use .scss files directly.

## Q4: How do I add global styles?

**A**: In styles.css or angular.json styles array.

## Q5: What are Angular animations?

**A**: Built-in animation system using @angular/animations.

## Q6: How do I make components responsive?

**A**: Use CSS media queries, flexbox, and grid.

## Q7: Can I use Tailwind with Angular?

**A**: Yes! Install and configure tailwind.config.js.

## Q8: What's :host selector?

**A**: Targets the component's host element.

## Q9: How do I style ng-content?

**A**: Use ::ng-deep (deprecated) or pass classes through.

## Q10: Can I animate with signals?

**A**: Yes! Trigger animations based on signal values.

