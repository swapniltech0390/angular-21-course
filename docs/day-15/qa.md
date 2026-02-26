# Day 15: Q&A - Final Project 🤔

## Q1: How should I structure a large Angular app?

**A**: Use feature modules, shared modules, and core module pattern.

## Q2: What's the best state management approach?

**A**: For most apps, Signal-based services. For complex apps, consider NgRx.

## Q3: How do I handle authentication?

**A**: Use HTTP interceptors for tokens, route guards for protection.

## Q4: What's the recommended folder structure?

**A**: features/, shared/, core/ with feature-based organization.

## Q5: How do I deploy an Angular app?

**A**: Build with `ng build --configuration=production`, deploy dist/ folder.

## Q6: Should I use standalone components?

**A**: Yes! They're the future of Angular (default in Angular 21).

## Q7: How do I handle environment variables?

**A**: Use environment files and Angular's environment configuration.

## Q8: What's the best way to handle forms?

**A**: Signal forms for new projects, reactive forms for existing.

## Q9: How do I implement real-time features?

**A**: Use WebSockets or Server-Sent Events with RxJS.

## Q10: What are the most important best practices?

**A**: Use Signals, OnPush, lazy loading, proper typing, testing, and follow Angular style guide.

