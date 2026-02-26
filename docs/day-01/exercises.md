# Day 1: Exercises

Complete these 3 exercises to reinforce what you learned today.

## Exercise 1: TypeScript Basics (30 minutes)

**App**: `day-01-exercise-01`

### Task
Create TypeScript interfaces and functions for a blog system.

### Requirements

1. Create `BlogPost` interface with:
   - id (number)
   - title (string)
   - content (string)
   - author (string)
   - publishedDate (Date)
   - tags (array of strings)
   - isPublished (boolean)

2. Create `createBlogPost` function that:
   - Takes title, content, and author as parameters
   - Returns a BlogPost object
   - Sets isPublished to false by default
   - Sets publishedDate to current date

3. Create `publishPost` function that:
   - Takes a BlogPost as parameter
   - Sets isPublished to true
   - Returns the updated post

### Running
```bash
nx serve day-01-exercise-01
```

### Solution
```bash
nx serve day-01-exercise-01-solution
```

---

## Exercise 2: Product Card Component (45 minutes)

**App**: `day-01-exercise-02`

### Task
Create a product card component that displays product information.

### Requirements

1. Create `Product` interface with:
   - id (number)
   - name (string)
   - price (number)
   - description (string)
   - inStock (boolean)

2. Display:
   - Product name
   - Product price (formatted as currency)
   - Product description
   - Stock status ("In Stock" or "Out of Stock")

3. Add "Add to Cart" button that:
   - Logs product name to console
   - Is disabled when out of stock

4. Style the component to look like a professional card

### Running
```bash
nx serve day-01-exercise-02
```

### Solution
```bash
nx serve day-01-exercise-02-solution
```

---

## Exercise 3: Interactive Counter (45 minutes)

**App**: `day-01-exercise-03`

### Task
Create a counter component with multiple features.

### Requirements

1. Display current count
2. Implement buttons:
   - Increment (+1)
   - Decrement (-1)
   - Reset (set to 0)
   - Increment by 5

3. Add validation:
   - Count cannot go below 0
   - Count cannot exceed 100
   - Show warning at limits

4. Add styling:
   - Different colors for ranges (0-33, 34-66, 67-100)
   - Disabled button states at limits

### Running
```bash
nx serve day-01-exercise-03
```

### Solution
```bash
nx serve day-01-exercise-03-solution
```

---

## Submission Checklist

- [ ] All TypeScript code compiles
- [ ] All components render correctly
- [ ] All interactions work
- [ ] Code is properly formatted
- [ ] Interfaces used for type safety

## Testing Your Work

```bash
# Serve your exercise
nx serve day-01-exercise-XX

# Compare with solution
nx serve day-01-exercise-XX-solution

# Run tests
nx test day-01-exercise-XX
```

## Need Help?

- Review `lecture-notes.md`
- Check `solutions.md`
- Review `qa.md`
- Check official Angular docs

---

**Time to Code!** Start with Exercise 1 and work your way through.
