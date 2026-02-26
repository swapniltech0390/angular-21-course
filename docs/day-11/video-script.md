# Day 11: Video Scripts - HTTP Client & API Integration

## Video 1: Main Lecture (40 minutes)

### Introduction (2 min)
"Welcome to Week 3! Today we'll master HTTP Client - connecting Angular to backend APIs."

### Segment 1: HTTP Client Basics (8 min)
- HttpClient overview
- provideHttpClient
- HTTP methods (GET, POST, PUT, DELETE)
- Request/response types
- Headers and params
- Type safety

### Segment 2: Observables & Signals (10 min)
- HTTP returns Observables
- Converting to signals
- toSignal() function
- **NEW: Resource API - declarative data loading**
- **NEW: Automatic loading/error states**
- **NEW: Reactive parameter updates**
- Error handling
- Loading states

### Segment 3: Interceptors (10 min)
- Functional interceptors
- Request modification
- Response handling
- Error interceptors
- Auth tokens
- Logging

### Segment 4: Advanced Patterns (8 min)
- Retry logic
- Caching
- Debouncing
- Cancellation
- Progress events
- File uploads

### Conclusion (2 min)
- HTTP best practices
- Error handling
- Day 12 preview

---

## Video 2: Live Coding (25 minutes)

### Introduction (1 min)
"Let's build a complete API service with error handling."

### Part 1: API Service (7 min)
- Create service
- HTTP methods
- Type definitions
- Base URL
- Error handling

### Part 2: Resource API (7 min)
- **NEW: Use Resource API for declarative loading**
- **NEW: Automatic loading/error/data states**
- **NEW: Reactive reloading on parameter changes**
- Loading states
- Error states
- Refresh logic
- Signal integration

### Part 3: Interceptors (6 min)
- Auth interceptor
- Error interceptor
- Loading interceptor
- Logging

### Part 4: Integration (4 min)
- Use in components
- Display data
- Handle errors
- Loading UI

### Conclusion (1 min)
- Review API layer
- Test requests

---

## Video 3: Exercise Walkthrough (20 minutes)

### Introduction (1 min)
"Let's solve today's HTTP exercises."

### Exercise 1: User API (5 min)
- CRUD operations
- Type safety
- Error handling
- Loading states

### Exercise 2: Search API (6 min)
- Debounced search
- Cancellation
- Results display
- Pagination

### Exercise 3: File Upload (7 min)
- Upload service
- Progress tracking
- Preview
- Error handling

### Conclusion (1 min)
- HTTP patterns
- Best practices

---

## Recording Notes

### Code Examples
- HttpClient usage
- Resource API
- Interceptors
- Error handling

### Visual Aids
- HTTP flow
- Interceptor chain
- Observable to Signal
- Error handling

### Tips
- Use Resource API
- Type everything
- Handle errors
- Show loading

---

**Total Duration**: ~85 minutes
