# Day 3: Components Deep Dive & Communication

Welcome to Day 3! Now that you understand Signals, let's explore how components communicate and work together to build complex applications.

## 📋 Learning Objectives

By the end of today, you will:
- Master component communication patterns
- Use Input/Output with Signals
- Understand ViewChild and ContentChild
- Work with component lifecycle hooks
- Build reusable component libraries
- Implement parent-child communication

## 📚 Materials

- **Lecture Notes**: `lecture-notes.md` - Deep dive into components
- **Video Script**: `video-script.md` - Video lecture content
- **Exercises**: `exercises.md` - 3 hands-on exercises
- **Solutions**: `solutions.md` - Detailed solutions
- **Q&A**: `qa.md` - Common questions answered

## 🎥 Video Lectures

### Main Lecture (40 minutes)
**[VIDEO PLACEHOLDER: Day 3 - Component Communication]**
- Input/Output patterns
- Signal inputs
- Component queries
- Lifecycle hooks

### Live Coding Demo (25 minutes)
**[VIDEO PLACEHOLDER: Day 3 - Building a Dashboard]**
- Parent-child communication
- Event handling
- Shared state
- Real-world patterns

### Exercise Walkthrough (20 minutes)
**[VIDEO PLACEHOLDER: Day 3 - Exercise Solutions]**
- Step-by-step solutions
- Best practices
- Common patterns

## ⏱️ Time Allocation

- Reading Lecture Notes: 50 minutes
- Watching Videos: 85 minutes
- Completing Exercises: 120 minutes
- Review & Practice: 45 minutes

**Total**: ~5 hours

## 🎯 Today's Challenge

Build a "Product Dashboard" with:
- Product list component
- Product detail component
- Shopping cart component
- Parent component managing state
- Signal-based communication

## ✅ Prerequisites

Before starting:
- [ ] Completed Day 1 & 2
- [ ] Understand Signals
- [ ] Comfortable with TypeScript
- [ ] Angular project running

## 📖 Reading Order

1. Read `lecture-notes.md` thoroughly
2. Watch main lecture video
3. Try exercises on your own
4. Watch live coding demo
5. Compare with solutions
6. Review Q&A section
7. Build today's challenge

## 🔗 Key Concepts

- **@Input()** - Pass data to child components
- **@Output()** - Emit events from child components
- **input()** - Signal-based inputs (Angular 21)
- **output()** - Signal-based outputs (Angular 21)
- **ViewChild** - Query child components
- **ContentChild** - Query projected content

## 💡 Component Communication Patterns

1. **Parent → Child**: Input properties
2. **Child → Parent**: Output events
3. **Sibling → Sibling**: Through parent or service
4. **Any → Any**: Shared service with Signals

## 🚀 Quick Example

```typescript
// Parent Component
@Component({
  selector: 'app-parent',
  template: `
    <app-child 
      [count]="count()" 
      (increment)="onIncrement()"
    />
  `
})
export class ParentComponent {
  count = signal(0);
  
  onIncrement() {
    this.count.update(n => n + 1);
  }
}

// Child Component
@Component({
  selector: 'app-child',
  template: `
    <p>Count: {{ count }}</p>
    <button (click)="increment.emit()">+1</button>
  `
})
export class ChildComponent {
  @Input() count = 0;
  @Output() increment = new EventEmitter();
}
```

## 📚 Resources

- [Component Interaction](https://angular.dev/guide/components/inputs)
- [Component Queries](https://angular.dev/guide/components/queries)
- [Lifecycle Hooks](https://angular.dev/guide/components/lifecycle)

## 🎓 Learning Tips

- Draw diagrams of component relationships
- Start with simple parent-child patterns
- Use TypeScript for type-safe communication
- Prefer Signals for reactive state
- Keep components focused and reusable

## 🔄 Building on Previous Days

**Day 1**: Component basics
**Day 2**: Signals for reactivity
**Day 3**: Components working together (today)

## 🎯 Success Criteria

By end of day, you should be able to:
- [ ] Pass data between components
- [ ] Handle events from child components
- [ ] Use ViewChild to access children
- [ ] Implement lifecycle hooks
- [ ] Build component hierarchies

## 🚨 Common Mistakes to Avoid

1. ❌ Mutating input properties
2. ❌ Not using EventEmitter for outputs
3. ❌ Accessing ViewChild before ngAfterViewInit
4. ❌ Creating tight coupling between components
5. ❌ Forgetting to unsubscribe from observables

## 🔗 Connection to Other Days

- **Day 4**: Templates will use these patterns
- **Day 7**: Services for complex communication
- **Day 12**: State management patterns

---

**Ready to master component communication?** Open `lecture-notes.md` and let's dive in!

