# Day 14: Video Scripts - Performance Optimization

## Video 1: Main Lecture (40 minutes)

### Introduction (2 min)
"Welcome to Day 14! Today we'll optimize Angular apps for production."

### Segment 1: Performance Basics (6 min)
- Performance metrics
- Core Web Vitals
- Angular performance
- Profiling tools
- Measurement

### Segment 2: Change Detection (10 min)
- **NEW: Zoneless by default in Angular 21!**
- **NEW: How Signals enable zoneless**
- **NEW: Performance benefits (~50KB smaller)**
- **NEW: Migration from Zone.js**
- How change detection works
- OnPush strategy (less critical with zoneless)
- Signal benefits
- Optimization tips

### Segment 3: Lazy Loading (8 min)
- Route-based lazy loading
- Component lazy loading
- Preloading strategies
- Bundle analysis
- Code splitting

### Segment 4: Advanced Optimization (12 min)
- Virtual scrolling
- TrackBy functions
- Pure pipes
- Memoization
- Image optimization
- Tree shaking

### Conclusion (2 min)
- Performance checklist
- Day 15 preview

---

## Video 2: Live Coding (25 minutes)

### Introduction (1 min)
"Let's optimize a slow application."

### Part 1: Profiling (5 min)
- **NEW: Compare Zone.js vs Zoneless performance**
- Chrome DevTools
- Angular DevTools
- Identify bottlenecks
- Measure baseline
- **NEW: Bundle size comparison**

### Part 2: Zoneless Migration (6 min)
- **NEW: Enable provideExperimentalZonelessChangeDetection()**
- **NEW: Convert properties to signals**
- **NEW: Remove ChangeDetectorRef usage**
- Add OnPush (optional with zoneless)
- Fix issues
- Measure improvement
- Signal benefits

### Part 3: Lazy Loading (6 min)
- Split routes
- Lazy components
- Preload strategy
- Bundle size

### Part 4: Virtual Scrolling (6 min)
- Install CDK
- Implement virtual scroll
- Performance gains
- Configuration

### Conclusion (1 min)
- Review improvements
- Measure results

---

## Video 3: Exercise Walkthrough (20 minutes)

### Introduction (1 min)
"Let's solve today's performance exercises."

### Exercise 1: OnPush Optimization (5 min)
- Add OnPush
- Fix change detection
- Measure improvement
- Best practices

### Exercise 2: Lazy Loading (6 min)
- Split modules
- Configure routes
- Preload strategy
- Bundle analysis

### Exercise 3: Large List (7 min)
- Virtual scrolling
- Pagination
- Infinite scroll
- Performance

### Conclusion (1 min)
- Optimization patterns
- Week 3 recap

---

## Recording Notes

### Code Examples
- OnPush components
- Lazy routes
- Virtual scroll
- Performance profiling

### Visual Aids
- Performance metrics
- Bundle analyzer
- Profiler screenshots
- Before/after comparison

### Tips
- Profile first
- Use OnPush
- Lazy load
- Measure impact

---

**Total Duration**: ~85 minutes
