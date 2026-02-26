# Day 5: Exercise Solutions - Styling & CSS ✅

## Exercise 1: Themed Button Component

```typescript
@Component({
  selector: 'app-button',
  standalone: true,
  template: `
    <button
      [class]="'btn btn-' + theme() + ' btn-' + size()"
      [disabled]="disabled()"
    >
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    :host {
      --primary: #007bff;
      --secondary: #6c757d;
      --danger: #dc3545;
    }
    
    .btn {
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 600;
      transition: all 0.2s;
    }
    
    .btn:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 4px 8px rgba(0,0,0,0.2);
    }
    
    .btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    
    .btn-primary { background: var(--primary); color: white; }
    .btn-secondary { background: var(--secondary); color: white; }
    .btn-danger { background: var(--danger); color: white; }
    
    .btn-small { padding: 6px 12px; font-size: 12px; }
    .btn-medium { padding: 10px 20px; font-size: 14px; }
    .btn-large { padding: 14px 28px; font-size: 16px; }
  `]
})
export class ButtonComponent {
  theme = input<'primary' | 'secondary' | 'danger'>('primary');
  size = input<'small' | 'medium' | 'large'>('medium');
  disabled = input(false);
}
```

## Exercise 2: Animated Card

```typescript
@Component({
  selector: 'app-animated-card',
  standalone: true,
  animations: [
    trigger('flip', [
      state('front', style({ transform: 'rotateY(0)' })),
      state('back', style({ transform: 'rotateY(180deg)' })),
      transition('front <=> back', animate('600ms ease-in-out'))
    ]),
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms', style({ opacity: 1 }))
      ])
    ])
  ],
  template: `
    <div class="card" [@flip]="flipped() ? 'back' : 'front'" (click)="flip()">
      <div class="front">
        <h3>Front</h3>
        <p>Click to flip</p>
      </div>
      <div class="back">
        <h3>Back</h3>
        <p>Click to flip back</p>
      </div>
    </div>
  `,
  styles: [`
    .card {
      width: 300px;
      height: 200px;
      position: relative;
      transform-style: preserve-3d;
      cursor: pointer;
    }
    
    .front, .back {
      position: absolute;
      width: 100%;
      height: 100%;
      backface-visibility: hidden;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      border-radius: 8px;
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
    
    .front { background: #007bff; color: white; }
    .back { background: #28a745; color: white; transform: rotateY(180deg); }
  `]
})
export class AnimatedCardComponent {
  flipped = signal(false);
  
  flip() {
    this.flipped.update(v => !v);
  }
}
```

## Exercise 3: Responsive Dashboard

```typescript
@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `
    <div [class.dark-theme]="isDark()">
      <button (click)="toggleTheme()">Toggle Theme</button>
      
      <div class="dashboard">
        <div class="widget">Widget 1</div>
        <div class="widget">Widget 2</div>
        <div class="widget">Widget 3</div>
        <div class="widget">Widget 4</div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      --bg: #ffffff;
      --text: #333333;
      --widget-bg: #f8f9fa;
    }
    
    .dark-theme {
      --bg: #1a1a1a;
      --text: #ffffff;
      --widget-bg: #2d2d2d;
    }
    
    div {
      background: var(--bg);
      color: var(--text);
      transition: all 0.3s;
    }
    
    .dashboard {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 20px;
      padding: 20px;
    }
    
    .widget {
      background: var(--widget-bg);
      padding: 20px;
      border-radius: 8px;
      min-height: 150px;
    }
    
    @media (max-width: 768px) {
      .dashboard {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent {
  isDark = signal(false);
  
  toggleTheme() {
    this.isDark.update(v => !v);
  }
}
```

## Summary
- CSS variables for theming
- Angular animations
- Responsive design with Grid
- ViewEncapsulation
- Dynamic styling with signals

