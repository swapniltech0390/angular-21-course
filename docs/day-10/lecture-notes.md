# Day 10: Lecture Notes - Signal Forms Part 2

## Form Arrays

```typescript
import { FormArray, FormControl } from '@angular/forms';

export class DynamicFormComponent {
  form = new FormGroup({
    name: new FormControl(''),
    hobbies: new FormArray([
      new FormControl(''),
      new FormControl('')
    ])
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

## Nested Forms

```typescript
form = new FormGroup({
  personalInfo: new FormGroup({
    firstName: new FormControl(''),
    lastName: new FormControl('')
  }),
  address: new FormGroup({
    street: new FormControl(''),
    city: new FormControl(''),
    zip: new FormControl('')
  })
});
```

## Custom Validators

```typescript
function emailDomain(domain: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const email = control.value;
    if (!email) return null;
    
    const valid = email.endsWith(`@${domain}`);
    return valid ? null : { emailDomain: { domain } };
  };
}

// Usage
email: new FormControl('', [emailDomain('company.com')])
```

## Async Validators

```typescript
function usernameAvailable(userService: UserService): AsyncValidatorFn {
  return (control: AbstractControl): Observable<ValidationErrors | null> => {
    return userService.checkUsername(control.value).pipe(
      map(available => available ? null : { usernameTaken: true }),
      catchError(() => of(null))
    );
  };
}

// Usage
username: new FormControl('', {
  asyncValidators: [usernameAvailable(this.userService)]
})
```

## Cross-Field Validation

```typescript
function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirm = group.get('confirmPassword')?.value;
  
  return password === confirm ? null : { passwordsMismatch: true };
}

form = new FormGroup({
  password: new FormControl(''),
  confirmPassword: new FormControl('')
}, { validators: passwordsMatch });
```

## Dynamic Forms

```typescript
export class SurveyComponent {
  form = new FormGroup({});
  
  questions = signal([
    { id: 1, type: 'text', label: 'Name' },
    { id: 2, type: 'email', label: 'Email' },
    { id: 3, type: 'number', label: 'Age' }
  ]);
  
  ngOnInit() {
    this.questions().forEach(q => {
      this.form.addControl(
        `question_${q.id}`,
        new FormControl('', Validators.required)
      );
    });
  }
}
```

## Summary

- **FormArray** - Dynamic field lists
- **Nested Forms** - Complex structures
- **Custom Validators** - Business logic
- **Async Validators** - Server validation
- **Cross-Field** - Multi-field validation
- **Dynamic Forms** - Runtime form generation

