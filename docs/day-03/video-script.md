# Day 3: Video Scripts - Component Communication

## Video 1: Main Lecture (40 minutes)

### Introduction (2 min)
"Welcome to Day 3! Today we'll master component communication - the foundation of building complex Angular applications."

### Segment 1: Communication Patterns (8 min)
- Parent to child (@Input)
- Child to parent (@Output)
- Service-based communication
- Signal-based patterns
- When to use each

### Segment 2: @Input and Signal Inputs (10 min)
- Traditional @Input()
- Signal inputs (new in Angular 21)
- Input transforms
- Required inputs
- Default values
- Type safety

### Segment 3: @Output and EventEmitter (8 min)
- Creating outputs
- EventEmitter<T>
- Emitting events
- Parent event handlers
- Type-safe events

### Segment 4: Service Communication (10 min)
- Shared services
- Signal-based services
- BehaviorSubject pattern
- State management basics
- Best practices

### Conclusion (2 min)
- Recap key patterns
- When to use each approach
- Day 4 preview

---

## Video 2: Live Coding (25 minutes)

### Introduction (1 min)
"Let's build a shopping cart with parent-child communication."

### Part 1: Product Card Component (6 min)
- Create component
- Add @Input for product
- Display product data
- Style the card

### Part 2: Add Events (6 min)
- Create @Output events
- Add to cart button
- View details button
- Emit events with data

### Part 3: Parent Component (6 min)
- Handle cart events
- Update cart state
- Display cart items
- Calculate total

### Part 4: Shared Service (5 min)
- Create CartService
- Use signals for state
- Inject in components
- Real-time updates

### Conclusion (1 min)
- Review architecture
- Test the application

---

## Video 3: Exercise Walkthrough (20 minutes)

### Introduction (1 min)
"Let's solve today's exercises together."

### Exercise 1: Product Card (5 min)
- Component structure
- Input/Output setup
- Event handling
- Testing

### Exercise 2: Parent-Child Counter (6 min)
- Signal inputs
- Multiple children
- Event coordination
- State management

### Exercise 3: Dashboard (7 min)
- Service architecture
- Component integration
- Signal reactivity
- Real-time updates

### Conclusion (1 min)
- Key takeaways
- Best practices

---

## Recording Notes

### Code Examples
- Product interface
- Signal inputs demo
- EventEmitter examples
- Service with signals

### Visual Aids
- Component tree diagram
- Data flow arrows
- Event bubbling
- Service injection

### Tips
- Show DevTools
- Demonstrate reactivity
- Common mistakes
- Debugging techniques

---

**Total Duration**: ~85 minutes
