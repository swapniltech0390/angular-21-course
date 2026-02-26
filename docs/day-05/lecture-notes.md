# Day 5: Lecture Notes - Styling & CSS in Angular

## Introduction

Angular provides powerful styling capabilities including component-scoped styles, CSS encapsulation, theming with CSS variables, and a built-in animation system. Today we'll master styling Angular applications.

## Component Styles

### Inline Styles

```typescript
@Component({
  selector: 'app-button',
  template: `<button>Click me</button>`,
  styles: [`
    button {
      background: #007bff;
      color: white;
      padding: 10px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
    }
    
    button:hover {
      background: #0056b3;
    }
  `]
})
export class ButtonComponent {}
```

### External Stylesheets

```typescript
@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.css']
})
export class CardComponent {}
```

### Multiple Stylesheets

```typescript
@Component({
  selector: 'app-complex',
  styleUrls: [
    './complex.component.css',
    './complex-theme.css',
    './complex-responsive.css'
  ]
})
export class ComplexComponent {}
```

---

## View Encapsulation

### Emulated (Default)

```typescript
@Component({
  selector: 'app-card',
  template: `<div class="card">Content</div>`,
  styles: [`
    .card {
      border: 1px solid #ddd;
    }
  `],
  encapsulation: ViewEncapsulation.Emulated // Default
})
```

Angular adds unique attributes to scope styles:
```html
<app-card _ngcontent-abc>
  <div class="card" _ngcontent-abc>Content</div>
</app-card>
```

### None (Global)

```typescript
@Component({
  encapsulation: ViewEncapsulation.None
})
```

Styles leak globally - use sparingly!

### ShadowDom (Native)

```typescript
@Component({
  encapsulation: ViewEncapsulation.ShadowDom
})
```

Uses native Shadow DOM - true encapsulation but limited browser support.

---

## Special Selectors

### :host

Targets the component's host element:

```css
:host {
  display: block;
  padding: 20px;
}

:host(.active) {
  background: #f0f0f0;
}

:host-context(.dark-theme) {
  background: #333;
  color: white;
}
```

### :host-context

Styles based on ancestor classes:

```css
:host-context(.mobile) {
  font-size: 14px;
}

:host-context(.desktop) {
  font-size: 16px;
}
```

### ::ng-deep (Deprecated)

Pierces encapsulation - avoid if possible:

```css
::ng-deep .child-component {
  color: red;
}
```

---

## CSS Variables (Custom Properties)

### Defining Variables

```css
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --spacing-unit: 8px;
  --border-radius: 4px;
}
```

### Using Variables

```css
.button {
  background: var(--primary-color);
  padding: var(--spacing-unit);
  border-radius: var(--border-radius);
}
```

### Component-Level Variables

```typescript
@Component({
  selector: 'app-themed',
  styles: [`
    :host {
      --component-bg: #fff;
      --component-text: #333;
    }
    
    .content {
      background: var(--component-bg);
      color: var(--component-text);
    }
  `]
})
```

### Dynamic Variables with Signals

```typescript
@Component({
  selector: 'app-dynamic',
  template: `
    <div class="box" [style.--box-color]="color()">
      Dynamic color
    </div>
  `,
  styles: [`
    .box {
      background: var(--box-color);
      padding: 20px;
    }
  `]
})
export class DynamicComponent {
  color = signal('#007bff');
  
  changeColor() {
    this.color.set('#28a745');
  }
}
```

---

## Theming

### Light/Dark Theme

```typescript
@Component({
  selector: 'app-root',
  template: `
    <div [class.dark-theme]="isDark()">
      <button (click)="toggleTheme()">Toggle Theme</button>
      <app-content />
    </div>
  `,
  styles: [`
    :host {
      --bg-color: #ffffff;
      --text-color: #333333;
      --border-color: #dddddd;
    }
    
    .dark-theme {
      --bg-color: #1a1a1a;
      --text-color: #ffffff;
      --border-color: #444444;
    }
    
    div {
      background: var(--bg-color);
      color: var(--text-color);
      min-height: 100vh;
    }
  `]
})
export class AppComponent {
  isDark = signal(false);
  
  toggleTheme() {
    this.isDark.update(v => !v);
  }
}
```

### Theme Service

```typescript
@Injectable({ providedIn: 'root' })
export class ThemeService {
  private theme = signal<'light' | 'dark'>('light');
  
  readonly currentTheme = this.theme.asReadonly();
  
  toggleTheme() {
    this.theme.update(t => t === 'light' ? 'dark' : 'light');
  }
  
  setTheme(theme: 'light' | 'dark') {
    this.theme.set(theme);
    document.body.classList.toggle('dark-theme', theme === 'dark');
  }
}
```

---

## Angular Animations

### Basic Animation

```typescript
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-fade',
  template: `
    <div [@fadeIn]="isVisible() ? 'visible' : 'hidden'">
      Content
    </div>
  `,
  animations: [
    trigger('fadeIn', [
      state('hidden', style({
        opacity: 0
      })),
      state('visible', style({
        opacity: 1
      })),
      transition('hidden => visible', animate('300ms ease-in')),
      transition('visible => hidden', animate('300ms ease-out'))
    ])
  ]
})
export class FadeComponent {
  isVisible = signal(true);
}
```

### Enter/Leave Animations

```typescript
animations: [
  trigger('fadeInOut', [
    transition(':enter', [
      style({ opacity: 0 }),
      animate('300ms', style({ opacity: 1 }))
    ]),
    transition(':leave', [
      animate('300ms', style({ opacity: 0 }))
    ])
  ])
]
```

### Complex Animations

```typescript
animations: [
  trigger('slideIn', [
    transition(':enter', [
      style({ transform: 'translateX(-100%)', opacity: 0 }),
      animate('400ms ease-out', style({ 
        transform: 'translateX(0)', 
        opacity: 1 
      }))
    ]),
    transition(':leave', [
      animate('400ms ease-in', style({ 
        transform: 'translateX(100%)', 
        opacity: 0 
      }))
    ])
  ])
]
```

### Stagger Animations

```typescript
animations: [
  trigger('listAnimation', [
    transition('* => *', [
      query(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        stagger(100, [
          animate('300ms ease-out', style({ 
            opacity: 1, 
            transform: 'translateY(0)' 
          }))
        ])
      ], { optional: true })
    ])
  ])
]
```

---

## Responsive Design

### Media Queries

```css
.container {
  padding: 20px;
}

@media (max-width: 768px) {
  .container {
    padding: 10px;
  }
}

@media (min-width: 1200px) {
  .container {
    max-width: 1140px;
    margin: 0 auto;
  }
}
```

### Flexbox Layout

```css
.flex-container {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
}

.flex-item {
  flex: 1 1 300px;
  min-width: 0;
}
```

### CSS Grid

```css
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}

@media (max-width: 768px) {
  .grid-container {
    grid-template-columns: 1fr;
  }
}
```

---

## Dynamic Styling

### Class Binding

```typescript
@Component({
  template: `
    <div [class.active]="isActive()">Content</div>
    <div [class]="dynamicClass()">Content</div>
    <div [ngClass]="{
      'active': isActive(),
      'disabled': isDisabled(),
      'large': size() === 'large'
    }">Content</div>
  `
})
export class DynamicComponent {
  isActive = signal(true);
  isDisabled = signal(false);
  size = signal<'small' | 'large'>('large');
  
  dynamicClass = computed(() => {
    return `btn btn-${this.size()}`;
  });
}
```

### Style Binding

```typescript
@Component({
  template: `
    <div [style.color]="textColor()">Colored text</div>
    <div [style.font-size.px]="fontSize()">Sized text</div>
    <div [ngStyle]="{
      'color': textColor(),
      'font-size': fontSize() + 'px',
      'background': bgColor()
    }">Styled content</div>
  `
})
export class StyledComponent {
  textColor = signal('#007bff');
  fontSize = signal(16);
  bgColor = signal('#f0f0f0');
}
```

---

## SCSS/SASS

### Variables

```scss
$primary-color: #007bff;
$secondary-color: #6c757d;
$spacing: 8px;

.button {
  background: $primary-color;
  padding: $spacing * 2;
}
```

### Nesting

```scss
.card {
  padding: 20px;
  
  .card-header {
    font-size: 18px;
    font-weight: bold;
  }
  
  .card-body {
    margin-top: 10px;
  }
  
  &:hover {
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  }
}
```

### Mixins

```scss
@mixin button-variant($bg, $color) {
  background: $bg;
  color: $color;
  
  &:hover {
    background: darken($bg, 10%);
  }
}

.btn-primary {
  @include button-variant(#007bff, white);
}

.btn-secondary {
  @include button-variant(#6c757d, white);
}
```

---

## Best Practices

### 1. Use Component Scoping

```typescript
// ✅ Good - scoped to component
@Component({
  styles: [`
    .card { padding: 20px; }
  `]
})
```

### 2. CSS Variables for Theming

```css
/* ✅ Good - flexible theming */
:root {
  --primary: #007bff;
}

.button {
  background: var(--primary);
}
```

### 3. Mobile-First Responsive

```css
/* ✅ Good - mobile first */
.container {
  padding: 10px;
}

@media (min-width: 768px) {
  .container {
    padding: 20px;
  }
}
```

### 4. Avoid !important

```css
/* ❌ Bad */
.button {
  color: red !important;
}

/* ✅ Good - increase specificity */
.card .button {
  color: red;
}
```

### 5. Use Animations Sparingly

```typescript
// ✅ Good - subtle, purposeful
animate('200ms ease-out')

// ❌ Bad - too slow, distracting
animate('2000ms')
```

---

## Summary

- **Component Styles** - Scoped to components
- **View Encapsulation** - Control style scoping
- **CSS Variables** - Dynamic theming
- **Animations** - Built-in animation system
- **Responsive Design** - Media queries, flexbox, grid
- **Dynamic Styling** - Class and style binding
- **SCSS/SASS** - Advanced CSS features

Angular's styling system is powerful and flexible for building beautiful, maintainable UIs!

