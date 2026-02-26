# Day 13: Lecture Notes - Testing with Vitest

## Vitest Setup

```typescript
// vitest.config.ts
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts']
  }
});
```

## Component Testing

```typescript
import { describe, it, expect } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { CounterComponent } from './counter.component';

describe('CounterComponent', () => {
  it('should create', () => {
    TestBed.configureTestingModule({
      imports: [CounterComponent]
    });
    
    const fixture = TestBed.createComponent(CounterComponent);
    const component = fixture.componentInstance;
    
    expect(component).toBeTruthy();
  });
  
  it('should increment count', () => {
    const fixture = TestBed.createComponent(CounterComponent);
    const component = fixture.componentInstance;
    
    component.increment();
    
    expect(component.count()).toBe(1);
  });
  
  it('should display count in template', () => {
    const fixture = TestBed.createComponent(CounterComponent);
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('0');
    
    fixture.componentInstance.increment();
    fixture.detectChanges();
    
    expect(compiled.textContent).toContain('1');
  });
});
```

## Service Testing

```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { DataService } from './data.service';

describe('DataService', () => {
  let service: DataService;
  
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DataService);
  });
  
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  
  it('should add item', () => {
    service.addItem('Test');
    expect(service.items$().length).toBe(1);
    expect(service.items$()[0]).toBe('Test');
  });
});
```

## HTTP Testing

```typescript
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

describe('ApiService', () => {
  let service: ApiService;
  let httpMock: HttpTestingController;
  
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ApiService]
    });
    
    service = TestBed.inject(ApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });
  
  afterEach(() => {
    httpMock.verify();
  });
  
  it('should fetch users', () => {
    const mockUsers = [{ id: 1, name: 'John' }];
    
    service.getUsers().subscribe(users => {
      expect(users).toEqual(mockUsers);
    });
    
    const req = httpMock.expectOne('/api/users');
    expect(req.request.method).toBe('GET');
    req.flush(mockUsers);
  });
});
```

## Mocking

```typescript
import { vi } from 'vitest';

describe('Component with Service', () => {
  it('should use mocked service', () => {
    const mockService = {
      getData: vi.fn().mockReturnValue(['mock data'])
    };
    
    TestBed.configureTestingModule({
      imports: [MyComponent],
      providers: [
        { provide: DataService, useValue: mockService }
      ]
    });
    
    const fixture = TestBed.createComponent(MyComponent);
    fixture.detectChanges();
    
    expect(mockService.getData).toHaveBeenCalled();
  });
});
```

## Async Testing

```typescript
it('should handle async operation', async () => {
  const fixture = TestBed.createComponent(AsyncComponent);
  const component = fixture.componentInstance;
  
  await component.loadData();
  fixture.detectChanges();
  
  expect(component.data$()).toHaveLength(3);
});
```

## Signal Testing

```typescript
it('should test signals', () => {
  const component = new CounterComponent();
  
  expect(component.count()).toBe(0);
  
  component.increment();
  expect(component.count()).toBe(1);
  
  expect(component.double()).toBe(2);
});
```

## Summary

- **Vitest** - Fast test runner
- **TestBed** - Angular testing utilities
- **Fixtures** - Component instances
- **Mocking** - Isolate dependencies
- **HTTP Testing** - Mock HTTP requests
- **Async** - Test async operations

