# Day 2: Signals & Reactivity 🎯

Welcome to Day 2! Today we're diving into one of Angular 21's most exciting features: Signals! If you've ever struggled with change detection or wondered why your app re-renders everything, you're going to love this.

## 🎓 What You'll Learn Today

By the end of today, you'll be able to:
- Understand what Signals are and why they're awesome
- Create and use Signals in your components
- Work with computed values that update automatically
- Handle side effects with the effect() function
- Build reactive UIs that just work™

## 📚 Topics Covered

### 1. Introduction to Signals (30 min)
- What are Signals and why do we need them?
- The problem with traditional change detection
- How Signals make your app faster and more predictable

### 2. Creating and Using Signals (45 min)
- The signal() function
- Reading signal values with ()
- Updating signals with set() and update()
- Common mistakes (and how to avoid them!)

### 3. Computed Signals (40 min)
- Deriving values from other signals
- Automatic dependency tracking
- Performance benefits of computed values

### 4. Effects and Side Effects (35 min)
- When to use effect()
- Cleaning up effects
- Best practices for side effects

### 5. Practical Examples (60 min)
- Building a shopping cart with Signals
- Creating a todo app with reactive state
- Real-world patterns and tips

## 🎯 Today's Exercises

### Exercise 1: Signal Basics
Create a simple counter using Signals. Learn the fundamentals of creating, reading, and updating signal values.

**Time**: 20-30 minutes  
**Difficulty**: Beginner  
**Key Concepts**: signal(), set(), update()

### Exercise 2: Shopping Cart with Signals
Build a shopping cart that automatically calculates totals using computed signals. Experience the power of reactive programming!

**Time**: 40-50 minutes  
**Difficulty**: Intermediate  
**Key Concepts**: computed(), signal arrays, reactive calculations

### Exercise 3: Todo App with Signals
Create a full-featured todo application with filtering, sorting, and statistics. Put everything together!

**Time**: 50-60 minutes  
**Difficulty**: Intermediate  
**Key Concepts**: Complex state management, multiple signals, computed values

## 📖 Resources

- **Lecture Notes**: Comprehensive 35-page guide with examples
- **Video Script**: Full walkthrough with live coding
- **Q&A**: 18 common questions answered
- **Solutions**: Detailed explanations for all exercises

## 🚀 Getting Started

```bash
# Run Exercise 1 (starter)
nx serve day-02-exercise-01

# Run Exercise 1 (solution)
nx serve day-02-exercise-01-solution

# Run Exercise 2 (starter)
nx serve day-02-exercise-02

# And so on...
```

## 💡 Prerequisites

Make sure you've completed Day 1 or are comfortable with:
- TypeScript basics
- Component fundamentals
- Template syntax
- Event binding

## 🎯 Learning Objectives

After today, you should be able to:
- ✅ Explain what Signals are and their benefits
- ✅ Create and manage signal state in components
- ✅ Use computed() for derived values
- ✅ Implement effects for side effects
- ✅ Build reactive UIs with confidence

## 🤔 Why Signals Matter

Remember the old days of manually triggering change detection? Or wondering why your component re-rendered when nothing changed? Signals solve these problems elegantly:

- **Predictable**: You always know when and why things update
- **Fast**: Only what needs to update actually updates
- **Simple**: Less boilerplate, more clarity
- **Powerful**: Complex reactivity made easy

## 📝 What to Expect

Today's going to be fun! Signals might feel a bit different at first (especially that `()` to read values), but once it clicks, you'll wonder how you ever lived without them.

We'll start simple, build up gradually, and by the end, you'll be building fully reactive applications with ease.

## 🎉 Let's Get Started!

Head over to the lecture notes to begin, or jump straight into the exercises if you're feeling adventurous!

Remember: It's okay to make mistakes. That's how we learn! 💪

---

**Estimated Time**: 3-4 hours  
**Difficulty**: Intermediate  
**Fun Level**: 🔥🔥🔥🔥🔥

Happy coding! 🚀
