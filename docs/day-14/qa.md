# Day 14: Q&A - Performance & Best Practices 🤔

## Q1: What's OnPush change detection?

**A**: Strategy that only checks component when inputs change or events fire.

## Q2: How do Signals improve performance?

**A**: Fine-grained reactivity - only updates what changed.

## Q3: What's lazy loading?

**A**: Loading code only when needed, reducing initial bundle size.

## Q4: How do I analyze bundle size?

**A**: Use `ng build --stats-json` and webpack-bundle-analyzer.

## Q5: What's tree-shaking?

**A**: Removing unused code from final bundle.

## Q6: How do I optimize images?

**A**: Use NgOptimizedImage directive, proper formats, lazy loading.

## Q7: What's code splitting?

**A**: Breaking code into smaller chunks loaded on demand.

## Q8: How do I detect memory leaks?

**A**: Use Chrome DevTools Memory profiler.

## Q9: What's preloading strategy?

**A**: Loading lazy modules in background after initial load.

## Q10: How do I optimize for production?

**A**: Use `ng build --configuration=production` with AOT, minification, etc.

