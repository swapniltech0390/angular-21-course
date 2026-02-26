# Day 2: Exercises - Signals & Reactivity 🎯

Ready to get your hands dirty with Signals? These exercises will take you from "what's a signal?" to "I'm building reactive apps!" Let's do this! 💪

## Exercise 1: Signal Basics - Counter App ⏱️

### Difficulty: Beginner
### Time: 20-30 minutes

### The Mission

Build a simple counter app using Signals. This is your "Hello World" for reactive programming!

### What You'll Build

A counter that can:
- Increment by 1
- Decrement by 1
- Reset to 0
- Show the current count
- Display whether the count is positive, negative, or zero

### Learning Objectives

- Create a signal with `signal()`
- Read signal values with `()`
- Update signals with `set()` and `update()`
- Use computed signals for derived values
- Display signal values in templates

### Requirements

1. **Create a count signal** starting at 0
2. **Create three methods**:
   - `increment()` - adds 1 to count
   - `decrement()` - subtracts 1 from count
   - `reset()` - sets count back to 0
3. **Create a computed signal** called `status` that returns:
   - "Positive" if count > 0
   - "Negative" if count < 0
   - "Zero" if count === 0
4. **Display** the count and status in your template
5. **Add buttons** for increment, decrement, and reset

### Starter Code Location

```bash
nx serve day-02-exercise-01
```

### Hints

- Remember to import `signal` and `computed` from '@angular/core'
- Use `count()` to read the value, not just `count`
- `update()` is perfect for incrementing: `count.update(n => n + 1)`
- Computed signals automatically update when their dependencies change

### Bonus Challenges

- Add buttons for +5 and -5
- Add a "double" computed signal that shows count * 2
- Prevent count from going below 0
- Add a history of all values
- **NEW**: Use `linkedSignal()` to create a "step size" that defaults based on count value (1 for small numbers, 10 for large numbers) but can be manually overridden

### Expected Output

```
Current Count: 5
Status: Positive

[Increment] [Decrement] [Reset]
```

---

## Exercise 2: Shopping Cart with Signals 🛒

### Difficulty: Intermediate
### Time: 40-50 minutes

### The Mission

Build a shopping cart that automatically calculates totals using computed signals. Experience the power of reactive programming!

### What You'll Build

A shopping cart with:
- List of products with prices
- Add to cart functionality
- Automatic subtotal calculation
- Automatic tax calculation (10%)
- Automatic total calculation
- Item count display
- Remove from cart functionality

### Learning Objectives

- Work with signal arrays
- Create multiple computed signals
- Chain computed signals together
- Handle complex state updates
- Build a real-world reactive UI

### Requirements

1. **Create a products signal** with at least 4 products (name, price, id)
2. **Create a cartItems signal** (empty array initially)
3. **Create computed signals** for:
   - `subtotal` - sum of all cart item prices
   - `tax` - 10% of subtotal
   - `total` - subtotal + tax
   - `itemCount` - number of items in cart
4. **Implement methods**:
   - `addToCart(product)` - adds product to cart
   - `removeFromCart(productId)` - removes product from cart
   - `clearCart()` - empties the cart
5. **Display**:
   - Product list with "Add to Cart" buttons
   - Cart items with "Remove" buttons
   - Subtotal, tax, and total
   - Item count

### Starter Code Location

```bash
nx serve day-02-exercise-02
```

### Hints

- Use `update()` to add items: `cartItems.update(items => [...items, product])`
- Use `filter()` to remove items: `cartItems.update(items => items.filter(...))`
- Computed signals can read other computed signals
- Use `reduce()` to calculate totals
- Format prices with `toFixed(2)` for currency display

### Bonus Challenges

- Add quantity tracking (same product can be added multiple times)
- Add a discount code system
- Show "Cart is empty" message when appropriate
- Add product images
- Implement a "Buy Now" button that clears cart and shows confirmation

### Expected Output

```
Products:
- Laptop ($999.99) [Add to Cart]
- Mouse ($29.99) [Add to Cart]
- Keyboard ($79.99) [Add to Cart]

Your Cart (2 items):
- Laptop ($999.99) [Remove]
- Mouse ($29.99) [Remove]

Subtotal: $1,029.98
Tax (10%): $103.00
Total: $1,132.98

[Clear Cart]
```

---

## Exercise 3: Todo App with Signals ✅

### Difficulty: Intermediate
### Time: 50-60 minutes

### The Mission

Create a full-featured todo application with filtering, sorting, and statistics. This is where everything comes together!

### What You'll Build

A todo app with:
- Add new todos
- Mark todos as complete/incomplete
- Delete todos
- Filter by: All, Active, Completed
- Sort by: Date, Priority
- Statistics (total, active, completed)
- Clear all completed todos

### Learning Objectives

- Manage complex state with multiple signals
- Create multiple computed signals for different views
- Implement filtering and sorting with computed signals
- Use effects for side effects (localStorage)
- Build a production-ready reactive application

### Requirements

1. **Create signals**:
   - `todos` - array of todo objects (id, text, completed, createdAt, priority)
   - `filter` - current filter ('all', 'active', 'completed')
   - `sortBy` - current sort ('date', 'priority')

2. **Create computed signals**:
   - `filteredTodos` - todos filtered by current filter
   - `sortedTodos` - filtered todos sorted by current sort
   - `totalCount` - total number of todos
   - `activeCount` - number of incomplete todos
   - `completedCount` - number of completed todos
   - `allCompleted` - true if all todos are completed

3. **Implement methods**:
   - `addTodo(text, priority)` - adds new todo
   - `toggleTodo(id)` - toggles completed status
   - `deleteTodo(id)` - removes todo
   - `setFilter(filter)` - changes current filter
   - `setSortBy(sortBy)` - changes current sort
   - `clearCompleted()` - removes all completed todos
   - `toggleAll()` - marks all as complete/incomplete

4. **Add an effect** to save todos to localStorage

5. **Display**:
   - Input field to add new todos
   - List of todos with checkboxes and delete buttons
   - Filter buttons (All, Active, Completed)
   - Sort dropdown (Date, Priority)
   - Statistics
   - "Clear Completed" button

### Starter Code Location

```bash
nx serve day-02-exercise-03
```

### Hints

- Use `Date.now()` for unique IDs and timestamps
- Priority can be 'low', 'medium', or 'high'
- For filtering: `todos().filter(t => filter === 'all' || ...)`
- For sorting: `[...todos].sort((a, b) => ...)`
- localStorage: `JSON.stringify()` and `JSON.parse()`
- Load from localStorage in constructor

### Bonus Challenges

- Add edit functionality (double-click to edit)
- Add due dates
- Add categories/tags
- Add search functionality
- Add drag-and-drop reordering
- Add animations for adding/removing todos
- Add keyboard shortcuts (Enter to add, Escape to cancel)

### Expected Output

```
[Add new todo...] [Priority: Medium ▼] [Add]

Filter: [All] [Active] [Completed]
Sort by: [Date ▼]

☐ Buy groceries (High) [Delete]
☑ Finish homework (Medium) [Delete]
☐ Call mom (Low) [Delete]

Statistics:
Total: 3 | Active: 2 | Completed: 1

[Clear Completed] [Toggle All]
```

---

## General Tips for All Exercises

### Before You Start

1. Read the requirements carefully
2. Look at the starter code
3. Plan your signals and computed signals
4. Think about the data flow

### While Working

1. Start with the signals (data)
2. Add the computed signals (derived data)
3. Implement the methods (actions)
4. Build the template (UI)
5. Test as you go!

### Debugging Tips

- Use `console.log(signal())` to check values
- Check the browser console for errors
- Remember: `signal()` to read, `signal.set()` to write
- Computed signals are read-only
- Effects run automatically - don't call them manually

### Common Mistakes to Avoid

- Forgetting the `()` when reading signals
- Mutating arrays/objects instead of creating new ones
- Using `effect()` when you should use `computed()`
- Not handling null/undefined values
- Creating signals inside methods

### Getting Help

- Check the lecture notes for examples
- Look at the solution if you're stuck
- Review the Q&A document
- Remember: struggling is part of learning!

### Testing Your Work

For each exercise, make sure:
- All buttons work
- All computed values update automatically
- No console errors
- UI updates when data changes
- Code is clean and readable

---

## Submission Checklist

Before moving on, make sure you've:

- [ ] Completed all three exercises
- [ ] Tested all functionality
- [ ] Compared with solutions
- [ ] Understood why the solutions work
- [ ] Tried at least one bonus challenge
- [ ] Celebrated your progress! 🎉

---

## What's Next?

After completing these exercises, you should feel comfortable with:
- Creating and using signals
- Building computed signals
- Managing reactive state
- Building real-world reactive UIs

Tomorrow we'll dive deeper into components and see how Signals integrate with component inputs, outputs, and communication patterns.

Keep up the great work! 💪

---

**Total Exercises**: 3  
**Estimated Time**: 2-2.5 hours  
**Difficulty Range**: Beginner to Intermediate  
**Fun Factor**: 🔥🔥🔥🔥🔥

Happy coding! 🚀
