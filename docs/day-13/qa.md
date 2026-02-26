# Day 13: Q&A - Testing with Vitest 🤔

## Q1: Why Vitest over Jasmine/Karma?

**A**: Vitest is faster, has better DX, and works great with Vite.

## Q2: How do I test a component?

**A**: Use TestBed to create component fixture and test rendered output.

## Q3: How do I test signals?

**A**: Call the signal and assert its value: `expect(component.count()).toBe(5)`

## Q4: What's a fixture?

**A**: Wrapper around component instance with testing utilities.

## Q5: How do I trigger events in tests?

**A**: Use fixture.debugElement.query and triggerEventHandler.

## Q6: How do I mock services?

**A**: Provide mock in TestBed.configureTestingModule.

## Q7: What's the difference between unit and integration tests?

**A**: Unit tests one piece in isolation. Integration tests multiple pieces together.

## Q8: How do I test async code?

**A**: Use async/await or fakeAsync/tick.

## Q9: What's code coverage?

**A**: Percentage of code executed by tests.

## Q10: How do I test HTTP requests?

**A**: Use HttpClientTestingModule and HttpTestingController.

