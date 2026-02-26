# Day 4: Exercise Solutions - Templates & Control Flow ✅

## Exercise 1: Dynamic List with @for

```typescript
@Component({
  selector: 'app-filterable-list',
  standalone: true,
  imports: [FormsModule],
  template: `
    <input [(ngModel)]="searchTerm" placeholder="Search..." />
    
    @if (filteredItems().length === 0) {
      <p class="empty">No results found</p>
    } @else {
      <ul>
        @for (item of filteredItems(); track item.id) {
          <li [innerHTML]="highlight(item.name)"></li>
        }
      </ul>
    }
  `
})
export class FilterableListComponent {
  searchTerm = signal('');
  items = signal([
    { id: 1, name: 'Angular' },
    { id: 2, name: 'React' },
    { id: 3, name: 'Vue' }
  ]);
  
  filteredItems = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.items().filter(item =>
      item.name.toLowerCase().includes(term)
    );
  });
  
  highlight(text: string): string {
    const term = this.searchTerm();
    if (!term) return text;
    const re = new RegExp(term, 'gi');
    return text.replace(re, match => `<mark>${match}</mark>`);
  }
}
```

## Exercise 2: Tab Component

```typescript
@Component({
  selector: 'app-tabs',
  standalone: true,
  template: `
    <div class="tabs">
      @for (tab of tabs; track tab.id) {
        <button
          (click)="activeTab.set(tab.id)"
          [class.active]="activeTab() === tab.id"
        >
          {{ tab.label }}
        </button>
      }
    </div>
    
    <div class="content">
      @switch (activeTab()) {
        @case ('profile') {
          <ng-container *ngTemplateOutlet="profileTemplate" />
        }
        @case ('settings') {
          <ng-container *ngTemplateOutlet="settingsTemplate" />
        }
        @case ('notifications') {
          <ng-container *ngTemplateOutlet="notificationsTemplate" />
        }
      }
    </div>
    
    <ng-template #profileTemplate>
      <h2>Profile</h2>
      <p>Profile content</p>
    </ng-template>
    
    <ng-template #settingsTemplate>
      <h2>Settings</h2>
      <p>Settings content</p>
    </ng-template>
    
    <ng-template #notificationsTemplate>
      <h2>Notifications</h2>
      <p>Notifications content</p>
    </ng-template>
  `
})
export class TabsComponent {
  activeTab = signal('profile');
  tabs = [
    { id: 'profile', label: 'Profile' },
    { id: 'settings', label: 'Settings' },
    { id: 'notifications', label: 'Notifications' }
  ];
}
```

## Exercise 3: Data Table

```typescript
@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [FormsModule],
  template: `
    <input [(ngModel)]="searchTerm" placeholder="Search..." />
    
    <table>
      <thead>
        <tr>
          @for (col of columns; track col.key) {
            <th (click)="sort(col.key)">
              {{ col.label }}
              @if (sortKey() === col.key) {
                <span>{{ sortOrder() === 'asc' ? '↑' : '↓' }}</span>
              }
            </th>
          }
        </tr>
      </thead>
      <tbody>
        @for (item of paginatedItems(); track item.id) {
          <tr [class.selected]="selectedIds().includes(item.id)">
            <td><input type="checkbox" (change)="toggleSelect(item.id)" /></td>
            <td>{{ item.name }}</td>
            <td>{{ item.email }}</td>
            <td>{{ item.role }}</td>
          </tr>
        }
      </tbody>
    </table>
    
    <div class="pagination">
      <button (click)="prevPage()" [disabled]="currentPage() === 1">Prev</button>
      <span>Page {{ currentPage() }} of {{ totalPages() }}</span>
      <button (click)="nextPage()" [disabled]="currentPage() === totalPages()">Next</button>
    </div>
  `
})
export class DataTableComponent {
  searchTerm = signal('');
  sortKey = signal<string>('name');
  sortOrder = signal<'asc' | 'desc'>('asc');
  currentPage = signal(1);
  pageSize = 10;
  selectedIds = signal<number[]>([]);
  
  columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' }
  ];
  
  items = signal([/* data */]);
  
  filteredItems = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.items().filter(item =>
      Object.values(item).some(val =>
        String(val).toLowerCase().includes(term)
      )
    );
  });
  
  sortedItems = computed(() => {
    const items = [...this.filteredItems()];
    const key = this.sortKey();
    const order = this.sortOrder();
    
    return items.sort((a, b) => {
      const aVal = a[key];
      const bVal = b[key];
      const result = aVal < bVal ? -1 : aVal > bVal ? 1 : 0;
      return order === 'asc' ? result : -result;
    });
  });
  
  paginatedItems = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    return this.sortedItems().slice(start, start + this.pageSize);
  });
  
  totalPages = computed(() =>
    Math.ceil(this.sortedItems().length / this.pageSize)
  );
  
  sort(key: string) {
    if (this.sortKey() === key) {
      this.sortOrder.update(o => o === 'asc' ? 'desc' : 'asc');
    } else {
      this.sortKey.set(key);
      this.sortOrder.set('asc');
    }
  }
  
  toggleSelect(id: number) {
    this.selectedIds.update(ids =>
      ids.includes(id) ? ids.filter(i => i !== id) : [...ids, id]
    );
  }
  
  nextPage() {
    this.currentPage.update(p => Math.min(p + 1, this.totalPages()));
  }
  
  prevPage() {
    this.currentPage.update(p => Math.max(p - 1, 1));
  }
}
```

## Summary

- **@for** - Efficient list rendering with track
- **@if/@else** - Conditional rendering
- **@switch** - Multiple conditions
- **ng-template** - Reusable templates
- **Computed signals** - Derived state
- **Event handling** - User interactions

