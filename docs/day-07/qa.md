# Day 7: Q&A - Services & DI 🤔

## Q1: What's providedIn: 'root'?

**A**: Makes the service a singleton available app-wide. Preferred over providers array.

## Q2: When should I provide a service at component level?

**A**: When you need a new instance per component (not shared).

## Q3: What are injection tokens?

**A**: Unique identifiers for dependencies, useful for non-class dependencies.

## Q4: Can services depend on other services?

**A**: Yes! Inject them in the constructor.

## Q5: What's the difference between @Injectable() and providedIn?

**A**: @Injectable() makes it injectable. providedIn specifies where it's provided.

## Q6: How do I create a factory provider?

**A**: Use useFactory in providers array.

## Q7: What's tree-shaking?

**A**: Removing unused code. providedIn: 'root' enables this for services.

## Q8: Can I have multiple instances of a service?

**A**: Yes, provide it at component level instead of root.

## Q9: What's forRoot() pattern?

**A**: Provides services once at root level (used in modules).

## Q10: How do I mock services in tests?

**A**: Use TestBed.configureTestingModule with mock providers.

