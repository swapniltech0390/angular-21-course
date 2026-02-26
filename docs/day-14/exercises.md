# Day 14: Exercises - Performance & Best Practices 🎯

## Exercise 1: Migrate to Zoneless (Beginner, 30 min)

Convert a Zone.js app to Zoneless with Signals.

**Requirements**:
- Enable `provideExperimentalZonelessChangeDetection()`
- Convert all properties to signals
- Replace getters with `computed()`
- Remove `ChangeDetectorRef` usage
- Test that everything still works
- **NEW**: Measure bundle size difference
- **NEW**: Compare performance before/after

**Starter**: `nx serve day-14-exercise-01`

**Hints**:
- Add provider in `main.ts` or `bootstrapApplication()`
- Convert `count = 0` to `count = signal(0)`
- Convert `get total()` to `total = computed(() => ...)`
- Remove all `markForCheck()` calls
- Use browser DevTools to measure performance

---

## Exercise 2: Zoneless + Resource API (Intermediate, 40 min)

Build a data-driven app with Zoneless and Resource API.

**Requirements**:
- Zoneless change detection enabled
- Use Resource API for all HTTP calls
- All state managed with Signals
- No Zone.js dependencies
- Loading/error states with signals
- Measure performance improvements

**Starter**: `nx serve day-14-exercise-02`

**Hints**:
- Combine `provideExperimentalZonelessChangeDetection()` with Resource API
- All async operations should update signals
- Use `resource()` for data fetching
- No manual change detection needed
- Profile with Chrome DevTools

---

## Exercise 3: Full Performance Optimization (Advanced, 60 min)

Build a high-performance app with all modern Angular 21 features.

**Requirements**:
- Zoneless change detection
- Resource API for HTTP
- Signal-based state management
- Lazy loading routes
- Virtual scrolling for lists
- Image optimization with NgOptimizedImage
- Bundle size optimization
- Performance profiling and metrics

**Starter**: `nx serve day-14-exercise-03`

**Hints**:
- Start with zoneless foundation
- Use signals everywhere
- Implement lazy loading for feature modules
- Use `@defer` for component lazy loading
- Add virtual scrolling for long lists
- Optimize images with `ngSrc`
- Run production build and analyze bundle
- Use Lighthouse for performance audit
