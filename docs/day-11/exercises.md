# Day 11: Exercises - HTTP Client & API 🎯

## Exercise 1: User List with Resource API (Beginner, 30 min)

Fetch and display users from an API using the new Resource API.

**Requirements**:
- Use `resource()` to fetch users
- Display loading state with `isLoading()`
- Handle errors with `error()`
- Display user list from `value()`
- Add manual reload button
- **NEW**: Compare with traditional HttpClient approach

**Starter**: `nx serve day-11-exercise-01`

**Hints**:
- Import `resource` from '@angular/core'
- Use `resource({ loader: () => this.http.get(...) })`
- Access data with `users.value()`, `users.isLoading()`, `users.error()`
- Call `users.reload()` to manually refresh

---

## Exercise 2: Search with Resource API (Intermediate, 40 min)

Build a search interface with reactive Resource API.

**Requirements**:
- Search input with signal
- Resource that reloads on search term change
- Display loading state during search
- Handle empty results
- Debounce search input (bonus)
- Show search history (bonus)

**Starter**: `nx serve day-11-exercise-02`

**Hints**:
- Use `request: () => ({ term: this.searchTerm() })`
- Resource automatically reloads when `searchTerm` changes
- Handle empty search term gracefully
- Use RxJS `debounceTime` for debouncing

---

## Exercise 3: Master-Detail with Dependent Resources (Advanced, 60 min)

Build a master-detail view with dependent Resource API calls.

**Requirements**:
- List of categories (first resource)
- Products for selected category (second resource)
- Product details for selected product (third resource)
- All using Resource API
- Loading states for each level
- Error handling at each level
- Breadcrumb navigation

**Starter**: `nx serve day-11-exercise-03`

**Hints**:
- Create separate resources for categories, products, and details
- Use `request: () => ({ id: this.selectedId() })` for dependent resources
- Each resource automatically reloads when its dependencies change
- Handle the case when no category/product is selected
