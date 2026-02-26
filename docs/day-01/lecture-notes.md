# Day 1: Lecture Notes - Environment Setup, TypeScript Basics & First Component

## Introduction

Welcome to Day 1! Today we're setting up your Angular 21 development environment, learning TypeScript essentials, and creating your first Angular component.

## Part 1: Understanding Angular 21

### What is Angular?

Angular is a TypeScript-based web application framework developed and maintained by Google. It provides:
- Component-based architecture
- Powerful CLI tools
- Built-in routing and forms
- Reactive programming with Signals
- Strong typing with TypeScript

### What's New in Angular 21?

1. **Zoneless by Default**: No more Zone.js dependency
2. **Signal Forms**: Experimental reactive forms built on Signals
3. **Vitest**: Modern, fast testing framework as default
4. **Angular Aria**: New accessibility library
5. **Standalone Components**: No NgModules required

## Part 2: TypeScript Essentials

### Basic Types

```typescript
// String
let name: string = "John";

// Number
let age: number = 25;

// Boolean
let isActive: boolean = true;

// Array
let numbers: number[] = [1, 2, 3];

// Any (avoid when possible)
let anything: any = "could be anything";
```

### Interfaces

```typescript
interface User {
  id: number;
  name: string;
  email: string;
  age?: number; // Optional property
}

const user: User = {
  id: 1,
  name: "Alice",
  email: "alice@example.com"
};
```

### Functions

```typescript
function add(a: number, b: number): number {
  return a + b;
}

const multiply = (a: number, b: number): number => a * b;

function greet(name: string, greeting?: string): string {
  return `${greeting || "Hello"}, ${name}!`;
}
```

### Classes

```typescript
class Person {
  constructor(
    public name: string,
    public age: number
  ) {}

  greet(): string {
    return `Hello, I'm ${this.name}`;
  }
}
```

## Part 3: Creating Your First Angular Project

### Using Angular CLI

```bash
ng new my-first-app
cd my-first-app
ng serve
```

### Project Structure

```
my-first-app/
├── src/
│   ├── app/              # Application code
│   ├── assets/           # Static files
│   ├── index.html        # Main HTML
│   └── main.ts           # Entry point
├── angular.json          # Angular config
├── package.json          # Dependencies
└── tsconfig.json         # TypeScript config
```

## Part 4: Understanding Components

### Component Anatomy

```typescript
import { Component } from '@angular/core';

@Component({
  selector: 'app-hello',
  standalone: true,
  template: `
    <h1>Hello, {{ name }}!</h1>
  `,
  styles: [`
    h1 { color: blue; }
  `]
})
export class HelloComponent {
  name: string = 'Developer';
}
```

### Creating Components with CLI

```bash
ng generate component components/user-card
# or shorthand
ng g c components/user-card
```

## Part 5: Data Binding

### Interpolation

```typescript
@Component({
  template: `
    <p>{{ title }}</p>
    <p>2 + 2 = {{ 2 + 2 }}</p>
  `
})
export class GreetingComponent {
  title = 'Welcome';
}
```

### Property Binding

```typescript
@Component({
  template: `
    <img [src]="imageUrl" [alt]="imageAlt">
    <button [disabled]="isDisabled">Click</button>
  `
})
export class ImageComponent {
  imageUrl = 'assets/logo.png';
  imageAlt = 'Logo';
  isDisabled = false;
}
```

### Event Binding

```typescript
@Component({
  template: `
    <p>Count: {{ count }}</p>
    <button (click)="increment()">+1</button>
  `
})
export class CounterComponent {
  count = 0;

  increment(): void {
    this.count++;
  }
}
```

## Part 6: Component Lifecycle

```typescript
import { Component, OnInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-lifecycle',
  template: `<p>Check console</p>`
})
export class LifecycleComponent implements OnInit, OnDestroy {
  
  constructor() {
    console.log('Constructor');
  }

  ngOnInit(): void {
    console.log('ngOnInit');
  }

  ngOnDestroy(): void {
    console.log('ngOnDestroy');
  }
}
```

## Summary

Today you learned:
- ✅ Angular 21 setup
- ✅ TypeScript fundamentals
- ✅ Component creation
- ✅ Data binding
- ✅ Component lifecycle

## Next Steps

Tomorrow (Day 2): Signals & Reactivity

---

**Practice Time!** Complete the exercises in the apps folder.
