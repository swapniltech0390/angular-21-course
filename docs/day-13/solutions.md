# Day 13: Exercise Solutions - Testing with Vitest ✅

## Exercise 1: Component Testing
```typescript
import { describe, it, expect, beforeEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { CounterComponent } from './counter.component';

describe('CounterComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [CounterComponent]
    });
  });
  
  it('should create', () => {
    const fixture = TestBed.createComponent(CounterComponent);
    expect(fixture.componentInstance).toBeTruthy();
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
  
  it('should emit event on button click', () => {
    const fixture = TestBed.createComponent(CounterComponent);
    const component = fixture.componentInstance;
    let emittedValue: number | undefined;
    
    component.valueChange.subscribe(value => {
      emittedValue = value;
    });
    
    component.increment();
    expect(emittedValue).toBe(1);
  });
  
  it('should test signal computed values', () => {
    const fixture = TestBed.createComponent(CounterComponent);
    const component = fixture.componentInstance;
    
    expect(component.double()).toBe(0);
    
    component.increment();
    expect(component.double()).toBe(2);
  });
});
```

## Exercise 2: Service Testing
```typescript
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { DataService } from './data.service';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';

describe('DataService', () => {
  let service: DataService;
  let httpMock: any;
  
  beforeEach(() => {
    httpMock = {
      get: vi.fn(),
      post: vi.fn()
    };
    
    TestBed.configureTestingModule({
      providers: [
        DataService,
        { provide: HttpClient, useValue: httpMock }
      ]
    });
    
    service = TestBed.inject(DataService);
  });
  
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  
  it('should fetch data', () => {
    const mockData = [{ id: 1, name: 'Test' }];
    httpMock.get.mockReturnValue(of(mockData));
    
    service.getData().subscribe(data => {
      expect(data).toEqual(mockData);
    });
    
    expect(httpMock.get).toHaveBeenCalledWith('/api/data');
  });
  
  it('should update signal state', () => {
    const mockData = [{ id: 1, name: 'Test' }];
    httpMock.get.mockReturnValue(of(mockData));
    
    service.loadData();
    
    expect(service.data$()).toEqual(mockData);
    expect(service.loading$()).toBe(false);
  });
  
  it('should handle errors', () => {
    httpMock.get.mockReturnValue(throwError(() => new Error('API Error')));
    
    service.loadData();
    
    expect(service.error$()).toBeTruthy();
    expect(service.loading$()).toBe(false);
  });
});
```

## Exercise 3: Integration Testing
```typescript
describe('TodoFeature Integration', () => {
  let store: TodoStore;
  let component: TodoListComponent;
  let fixture: ComponentFixture<TodoListComponent>;
  
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TodoListComponent],
      providers: [TodoStore]
    });
    
    store = TestBed.inject(TodoStore);
    fixture = TestBed.createComponent(TodoListComponent);
    component = fixture.componentInstance;
  });
  
  it('should add todo through component', () => {
    component.newTodoText = 'Test Todo';
    component.addTodo();
    
    expect(store.todos$()).toHaveLength(1);
    expect(store.todos$()[0].text).toBe('Test Todo');
  });
  
  it('should display todos in template', () => {
    store.addTodo('Todo 1');
    store.addTodo('Todo 2');
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Todo 1');
    expect(compiled.textContent).toContain('Todo 2');
  });
  
  it('should filter todos', () => {
    store.addTodo('Active Todo');
    store.addTodo('Completed Todo');
    store.toggleTodo(store.todos$()[1].id);
    
    store.setFilter('active');
    fixture.detectChanges();
    
    expect(component.filteredTodos()).toHaveLength(1);
  });
  
  it('should handle form submission', async () => {
    const form = fixture.nativeElement.querySelector('form');
    const input = fixture.nativeElement.querySelector('input');
    
    input.value = 'New Todo';
    input.dispatchEvent(new Event('input'));
    form.dispatchEvent(new Event('submit'));
    
    await fixture.whenStable();
    fixture.detectChanges();
    
    expect(store.todos$()).toHaveLength(1);
  });
});
```

## Summary
- Component testing with TestBed
- Service testing with mocks
- Signal testing
- Integration testing
- Event testing
- Async testing

