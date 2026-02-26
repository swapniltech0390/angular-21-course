# Day 15: Lecture Notes - Final Project

## Project Overview

Build a complete task management application using all concepts learned.

## Architecture

```
task-app/
├── features/
│   ├── auth/
│   │   ├── login.component.ts
│   │   ├── auth.service.ts
│   │   └── auth.guard.ts
│   ├── tasks/
│   │   ├── task-list.component.ts
│   │   ├── task-detail.component.ts
│   │   ├── task-form.component.ts
│   │   └── task.service.ts
│   └── settings/
│       └── settings.component.ts
├── shared/
│   ├── components/
│   ├── directives/
│   ├── pipes/
│   └── services/
└── core/
    ├── state/
    ├── guards/
    └── interceptors/
```

## State Management

```typescript
@Injectable({ providedIn: 'root' })
export class TaskStore {
  private tasks = signal<Task[]>([]);
  private filter = signal<TaskFilter>('all');
  private loading = signal(false);
  
  readonly tasks$ = this.tasks.asReadonly();
  readonly filteredTasks = computed(() => {
    const tasks = this.tasks();
    const filter = this.filter();
    
    switch (filter) {
      case 'active': return tasks.filter(t => !t.completed);
      case 'completed': return tasks.filter(t => t.completed);
      default: return tasks;
    }
  });
  
  readonly stats = computed(() => ({
    total: this.tasks().length,
    active: this.tasks().filter(t => !t.completed).length,
    completed: this.tasks().filter(t => t.completed).length
  }));
  
  async loadTasks() {
    this.loading.set(true);
    try {
      const tasks = await this.api.getTasks();
      this.tasks.set(tasks);
    } finally {
      this.loading.set(false);
    }
  }
  
  addTask(task: Task) {
    this.tasks.update(tasks => [...tasks, task]);
  }
  
  updateTask(id: string, updates: Partial<Task>) {
    this.tasks.update(tasks =>
      tasks.map(t => t.id === id ? { ...t, ...updates } : t)
    );
  }
  
  deleteTask(id: string) {
    this.tasks.update(tasks => tasks.filter(t => t.id !== id));
  }
}
```

## Routing

```typescript
export const routes: Routes = [
  { path: '', redirectTo: '/tasks', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'tasks',
    component: TasksComponent,
    canActivate: [authGuard],
    children: [
      { path: '', component: TaskListComponent },
      { path: ':id', component: TaskDetailComponent }
    ]
  },
  {
    path: 'settings',
    loadComponent: () => import('./settings/settings.component')
      .then(m => m.SettingsComponent),
    canActivate: [authGuard]
  }
];
```

## Authentication

```typescript
@Injectable({ providedIn: 'root' })
export class AuthService {
  private user = signal<User | null>(null);
  readonly user$ = this.user.asReadonly();
  readonly isAuthenticated = computed(() => this.user() !== null);
  
  async login(email: string, password: string) {
    const user = await this.api.login(email, password);
    this.user.set(user);
    localStorage.setItem('token', user.token);
  }
  
  logout() {
    this.user.set(null);
    localStorage.removeItem('token');
  }
}

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  
  if (auth.isAuthenticated()) {
    return true;
  }
  
  return router.createUrlTree(['/login']);
};
```

## Forms

```typescript
@Component({
  selector: 'app-task-form',
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="title" placeholder="Task title" />
      <textarea formControlName="description"></textarea>
      <select formControlName="priority">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      <input type="date" formControlName="dueDate" />
      <button [disabled]="form.invalid()">Save</button>
    </form>
  `
})
export class TaskFormComponent {
  form = new FormGroup({
    title: new FormControl('', [Validators.required]),
    description: new FormControl(''),
    priority: new FormControl('medium'),
    dueDate: new FormControl('')
  });
  
  onSubmit() {
    if (this.form.valid()) {
      const task = this.form.value();
      this.taskStore.addTask(task);
    }
  }
}
```

## Testing

```typescript
describe('TaskStore', () => {
  let store: TaskStore;
  
  beforeEach(() => {
    TestBed.configureTestingModule({});
    store = TestBed.inject(TaskStore);
  });
  
  it('should add task', () => {
    const task = { id: '1', title: 'Test', completed: false };
    store.addTask(task);
    expect(store.tasks$()).toContain(task);
  });
  
  it('should filter tasks', () => {
    store.addTask({ id: '1', title: 'Task 1', completed: false });
    store.addTask({ id: '2', title: 'Task 2', completed: true });
    
    store.setFilter('active');
    expect(store.filteredTasks()).toHaveLength(1);
  });
});
```

## Deployment

```bash
# Build for production
ng build --configuration=production

# Deploy to hosting
# - Netlify
# - Vercel
# - Firebase Hosting
# - AWS S3
```

## Best Practices Applied

- ✅ Signals for state management
- ✅ Standalone components
- ✅ OnPush change detection
- ✅ Lazy loading
- ✅ Route guards
- ✅ HTTP interceptors
- ✅ Form validation
- ✅ Error handling
- ✅ Loading states
- ✅ Responsive design
- ✅ Accessibility
- ✅ Testing
- ✅ Performance optimization

## Summary

The final project integrates all concepts:
- Component architecture
- State management with Signals
- Routing and navigation
- Forms and validation
- HTTP and API integration
- Authentication and guards
- Testing
- Performance optimization

Congratulations on completing the Angular 21 course! 🎉

