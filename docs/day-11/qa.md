# Day 11: Q&A - HTTP Client & API 🤔

## Q1: How do I make HTTP requests?

**A**: Inject HttpClient and use get(), post(), put(), delete() methods.

## Q2: What are HTTP interceptors?

**A**: Middleware that intercepts HTTP requests/responses (for auth, logging, etc.).

## Q3: How do I handle errors?

**A**: Use catchError operator or error callback in subscribe.

## Q4: What's the difference between subscribe and toSignal?

**A**: subscribe is manual, toSignal converts Observable to Signal automatically.

## Q5: How do I add headers?

**A**: Pass HttpHeaders in options: `{ headers: new HttpHeaders({...}) }`

## Q6: Can I cancel HTTP requests?

**A**: Yes, unsubscribe from the subscription or use takeUntil.

## Q7: How do I implement retry logic?

**A**: Use retry() or retryWhen() operators.

## Q8: What's request caching?

**A**: Storing responses to avoid redundant requests.

## Q9: How do I upload files?

**A**: Use FormData and post() method.

## Q10: What's CORS and how do I handle it?

**A**: Cross-Origin Resource Sharing. Configure on backend, use proxy in development.

