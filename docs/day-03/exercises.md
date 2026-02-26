# Day 3: Exercises - Component Communication 🎯

## Exercise 1: Product Card with Events (Beginner, 30 min)

Build a product card that emits events to parent component.

**Requirements**:
- Display product name, price, image
- "Add to Cart" button emits event
- "View Details" button emits event
- Use @Input() for product data
- Use @Output() for events

**Starter**: `nx serve day-03-exercise-01`

---

## Exercise 2: Parent-Child Counter (Intermediate, 40 min)

Build a counter system with parent managing state and multiple child displays.

**Requirements**:
- Parent holds count signal
- Child components display count
- Child buttons emit increment/decrement events
- Show count in multiple formats (number, words, roman numerals)
- Use signal inputs

**Starter**: `nx serve day-03-exercise-02`

---

## Exercise 3: Dashboard with Shared State (Advanced, 60 min)

Build a dashboard with multiple components sharing state via service.

**Requirements**:
- Product list component
- Cart component
- Summary component
- Shared CartService with signals
- Add/remove products
- Real-time total calculation

**Starter**: `nx serve day-03-exercise-03`
