# Day 12: Q&A - State Management 🤔

## Q1: Do I need NgRx with Signals?

**A**: Not necessarily. Signals provide built-in reactivity. Use NgRx for complex apps.

## Q2: How do I create a state store with signals?

**A**: Create a service with private writable signals and public readonly signals.

## Q3: What's the difference between local and global state?

**A**: Local = component-specific. Global = shared across app.

## Q4: How do I handle async state?

**A**: Use loading/error/data pattern with signals.

## Q5: Should I use BehaviorSubject or Signals?

**A**: Prefer Signals for new code. They're simpler and more performant.

## Q6: How do I persist state?

**A**: Use effects to sync with localStorage/sessionStorage.

## Q7: What's optimistic updates?

**A**: Update UI immediately, rollback if server request fails.

## Q8: How do I compose state?

**A**: Use computed signals to derive state from multiple sources.

## Q9: What's the single source of truth principle?

**A**: One authoritative data source, everything else derives from it.

## Q10: How do I debug state?

**A**: Use Angular DevTools and console.log in effects.

