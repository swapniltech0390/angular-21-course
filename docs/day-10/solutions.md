# Day 10: Exercise Solutions - Signal Forms Part 2 ✅

## Exercise 1: Dynamic Form Fields
```typescript
@Component({
  template: `
    <form [formGroup]="form">
      <div formArrayName="hobbies">
        @for (hobby of hobbies.controls; track $index) {
          <div>
            <input [formControlName]="$index" />
            <button (click)="removeHobby($index)">Remove</button>
          </div>
        }
      </div>
      <button (click)="addHobby()">Add Hobby</button>
    </form>
  `
})
export class DynamicFormComponent {
  form = new FormGroup({
    hobbies: new FormArray([new FormControl('')])
  });
  
  get hobbies() {
    return this.form.controls.hobbies;
  }
  
  addHobby() {
    this.hobbies.push(new FormControl(''));
  }
  
  removeHobby(index: number) {
    this.hobbies.removeAt(index);
  }
}
```

## Exercise 2: Survey Builder
```typescript
@Component({
  template: `
    <form [formGroup]="form">
      @for (question of questions(); track question.id) {
        <div>
          <label>{{ question.label }}</label>
          @switch (question.type) {
            @case ('text') {
              <input [formControlName]="'q_' + question.id" />
            }
            @case ('select') {
              <select [formControlName]="'q_' + question.id">
                @for (opt of question.options; track opt) {
                  <option [value]="opt">{{ opt }}</option>
                }
              </select>
            }
          }
          
          @if (question.showIf && shouldShow(question.showIf)) {
            <!-- Conditional question -->
          }
        </div>
      }
      
      <p>Progress: {{ progress() }}%</p>
      <button [disabled]="form.invalid()">Submit</button>
    </form>
  `
})
export class SurveyComponent {
  form = new FormGroup({});
  
  questions = signal([
    { id: 1, type: 'text', label: 'Name', showIf: null },
    { id: 2, type: 'select', label: 'Role', options: ['Dev', 'Designer'], showIf: null },
    { id: 3, type: 'text', label: 'Experience', showIf: { questionId: 2, value: 'Dev' } }
  ]);
  
  progress = computed(() => {
    const total = this.questions().length;
    const answered = Object.values(this.form.value()).filter(v => v).length;
    return Math.round((answered / total) * 100);
  });
  
  ngOnInit() {
    this.questions().forEach(q => {
      this.form.addControl(`q_${q.id}`, new FormControl('', Validators.required));
    });
  }
  
  shouldShow(condition: any): boolean {
    const value = this.form.get(`q_${condition.questionId}`)?.value;
    return value === condition.value;
  }
}
```

## Exercise 3: Order Form
```typescript
@Component({
  template: `
    <form [formGroup]="form">
      <div formGroupName="personalInfo">
        <input formControlName="firstName" />
        <input formControlName="lastName" />
      </div>
      
      <div formArrayName="items">
        @for (item of items.controls; track $index) {
          <div [formGroupName]="$index">
            <select formControlName="product">
              @for (p of products; track p.id) {
                <option [value]="p.id">{{ p.name }}</option>
              }
            </select>
            <input type="number" formControlName="quantity" />
          </div>
        }
      </div>
      
      <div formGroupName="address">
        <input formControlName="street" />
        <input formControlName="city" />
        <input formControlName="zip" />
      </div>
      
      <div class="summary">
        <p>Total: ${{ total() }}</p>
      </div>
      
      <button [disabled]="form.invalid()">Place Order</button>
    </form>
  `
})
export class OrderFormComponent {
  form = new FormGroup({
    personalInfo: new FormGroup({
      firstName: new FormControl('', Validators.required),
      lastName: new FormControl('', Validators.required)
    }),
    items: new FormArray([
      new FormGroup({
        product: new FormControl('', Validators.required),
        quantity: new FormControl(1, [Validators.required, Validators.min(1)])
      })
    ]),
    address: new FormGroup({
      street: new FormControl('', Validators.required),
      city: new FormControl('', Validators.required),
      zip: new FormControl('', [Validators.required, Validators.pattern(/^\d{5}$/)])
    })
  });
  
  products = [
    { id: 1, name: 'Product 1', price: 10 },
    { id: 2, name: 'Product 2', price: 20 }
  ];
  
  get items() {
    return this.form.controls.items;
  }
  
  total = computed(() => {
    return this.items.controls.reduce((sum, item) => {
      const productId = item.value.product;
      const quantity = item.value.quantity || 0;
      const product = this.products.find(p => p.id === productId);
      return sum + (product?.price || 0) * quantity;
    }, 0);
  });
}
```

## Summary
- FormArray for dynamic fields
- Nested FormGroups
- Custom validators
- Cross-field validation
- Conditional fields
- Complex form structures

