# Day 15: Final Project Solution - Task Management App ✅

## Project Structure
```
task-app/
├── features/
│   ├── auth/
│   ├── tasks/
│   └── settings/
├── shared/
│   ├── components/
│   ├── services/
│   └── pipes/
└── core/
    ├── state/
    ├── guards/
    └── interceptors/
```

## Core State Management
```typescript
// task.store.ts
@Injectable({ providedIn: 'root' })
export class TaskStore {
  private tasks = signal<Task[]>([]);
  private filter = signal<TaskFilter>('all');
  private loading = signal(false);
  private error = signal<string | null>(null);
  
  readonly tasks$ = this.tasks.asReadonly();
  readonly loading$ = this.loading.asReadonly();
  readonly error$ = this.error.asReadonly();
  
  readonly filteredTasks = computed(() => {
    const tasks = this.tasks();
    const filter = this.filter();
    
    switch (filter) {
      case 'active': return tasks.filter(t => !t.completed);
      case 'completed': return tasks.filter(t => t.completed);
      case 'today': return tasks.filter(t => this.isToday(t.dueDate));
      default: return tasks;
    }
  });
  
  readonly stats = computed(() => ({
    total: this.tasks().length,
    active: this.tasks().filter(t => !t.completed).length,
    completed: this.tasks().filter(t => t.completed).length,
    overdue: this.tasks().filter(t => this.isOverdue(t)).length
  }));
  
  async loadTasks() {
    this.loading.set(true);
    this.error.set(null);
    try {
      const tasks = await firstValueFrom(this.api.getTasks());
      this.tasks.set(tasks);
    } catch (err) {
      this.error.set(err.message);
    } finally {
      this.loading.set(false);
    }
  }
  
  async addTask(task: Omit<Task, 'id'>) {
    const newTask = { ...task, id: Date.now().toString() };
    this.tasks.update(tasks => [...tasks, newTask]);
    
    try {
      const saved = await firstValueFrom(this.api.createTask(newTask));
      this.tasks.update(tasks =>
        tasks.map(t => t.id === newTask.id ? saved : t)
      );
    } catch (err) {
      this.tasks.update(tasks => tasks.filter(t => t.id !== newTask.id));
      throw err;
    }
  }
  
  async updateTask(id: string, updates: Partial<Task>) {
    const original = this.tasks().find(t => t.id === id);
    this.tasks.update(tasks =>
      tasks.map(t => t.id === id ? { ...t, ...updates } : t)
    );
    
    try {
      await firstValueFrom(this.api.updateTask(id, updates));
    } catch (err) {
      if (original) {
        this.tasks.update(tasks =>
          tasks.map(t => t.id === id ? original : t)
        );
      }
      throw err;
    }
  }
  
  async deleteTask(id: string) {
    const original = this.tasks().find(t => t.id === id);
    this.tasks.update(tasks => tasks.filter(t => t.id !== id));
    
    try {
      await firstValueFrom(this.api.deleteTask(id));
    } catch (err) {
      if (original) {
        this.tasks.update(tasks => [...tasks, original]);
      }
      throw err;
    }
  }
  
  setFilter(filter: TaskFilter) {
    this.filter.set(filter);
  }
  
  private isToday(date: Date): boolean {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  }
  
  private isOverdue(task: Task): boolean {
    return !task.completed && new Date(task.dueDate) < new Date();
  }
}
```

## Authentication
```typescript
// auth.service.ts
@Injectable({ providedIn: 'root' })
export class AuthService {
  private user = signal<User | null>(null);
  readonly user$ = this.user.asReadonly();
  readonly isAuthenticated = computed(() => this.user() !== null);
  
  async login(email: string, password: string) {
    const user = await firstValueFrom(
      this.http.post<User>('/api/auth/login', { email, password })
    );
    this.user.set(user);
    localStorage.setItem('token', user.token);
  }
  
  logout() {
    this.user.set(null);
    localStorage.removeItem('token');
  }
  
  async checkAuth() {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const user = await firstValueFrom(
          this.http.get<User>('/api/auth/me')
        );
        this.user.set(user);
      } catch {
        this.logout();
      }
    }
  }
}

// auth.guard.ts
export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  
  if (auth.isAuthenticated()) {
    return true;
  }
  
  return router.createUrlTree(['/login']);
};
```

## Task Components
```typescript
// task-list.component.ts
@Component({
  selector: 'app-task-list',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="filters">
      @for (filter of filters; track filter.value) {
        <button
          (click)="store.setFilter(filter.value)"
          [class.active]="currentFilter() === filter.value"
        >
          {{ filter.label }}
        </button>
      }
    </div>
    
    @if (store.loading$()) {
      <app-spinner />
    } @else if (store.error$()) {
      <app-error [message]="store.error$()" />
    } @else {
      <div class="tasks">
        @for (task of store.filteredTasks(); track task.id) {
          <app-task-card
            [task]="task"
            (toggle)="store.updateTask(task.id, { completed: !task.completed })"
            (delete)="store.deleteTask(task.id)"
            (edit)="editTask(task)"
          />
        } @empty {
          <p class="empty">No tasks found</p>
        }
      </div>
    }
    
    <button class="fab" (click)="openAddDialog()">+</button>
  `
})
export class TaskListComponent {
  store = inject(TaskStore);
  
  filters = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
    { value: 'today', label: 'Today' }
  ];
  
  ngOnInit() {
    this.store.loadTasks();
  }
}

// task-form.component.ts
@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="title" placeholder="Task title" />
      <textarea formControlName="description" placeholder="Description"></textarea>
      
      <select formControlName="priority">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
      
      <input type="date" formControlName="dueDate" />
      
      <div class="actions">
        <button type="button" (click)="cancel()">Cancel</button>
        <button type="submit" [disabled]="form.invalid()">Save</button>
      </div>
    </form>
  `
})
export class TaskFormComponent {
  @Input() task?: Task;
  @Output() save = new EventEmitter<Task>();
  @Output() cancel = new EventEmitter<void>();
  
  form = new FormGroup({
    title: new FormControl('', [Validators.required]),
    description: new FormControl(''),
    priority: new FormControl('medium'),
    dueDate: new FormControl('', [Validators.required])
  });
  
  ngOnInit() {
    if (this.task) {
      this.form.patchValue(this.task);
    }
  }
  
  onSubmit() {
    if (this.form.valid()) {
      this.save.emit(this.form.value() as Task);
    }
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

## Testing
```typescript
describe('TaskStore', () => {
  let store: TaskStore;
  
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TaskStore]
    });
    store = TestBed.inject(TaskStore);
  });
  
  it('should add task', async () => {
    await store.addTask({
      title: 'Test Task',
      description: '',
      priority: 'medium',
      dueDate: new Date(),
      completed: false
    });
    
    expect(store.tasks$()).toHaveLength(1);
  });
  
  it('should filter tasks', () => {
    store.addTask({ title: 'Active', completed: false });
    store.addTask({ title: 'Done', completed: true });
    
    store.setFilter('active');
    expect(store.filteredTasks()).toHaveLength(1);
  });
});
```

## Summary
Complete task management app with:
- Signal-based state management
- Authentication and guards
- CRUD operations
- Optimistic updates
- Responsive design
- Testing
- Performance optimization
- Production-ready code

Congratulations on completing the Angular 21 course! 🎉

