# Day 9: Lecture Notes - Signal Forms Part 1

## Signal Forms Basics

Signal Forms are Angular's experimental reactive forms using signals (Angular 21+).

```typescript
import { FormControl, FormGroup, Validators } from '@angular/forms';

export class LoginComponent {
  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });
  
  // Access as signals
  email = this.form.controls.email.value; // Signal<string>
  isValid = this.form.valid; // Signal<boolean>
  
  onSubmit() {
    if (this.form.valid()) {
      console.log(this.form.value());
    }
  }
}
```

## Form Validation

```typescript
// Built-in validators
Validators.required
Validators.email
Validators.minLength(6)
Validators.maxLength(100)
Validators.pattern(/^[a-z]+$/)

// Custom validator
function passwordMatch(control: AbstractControl) {
  const password = control.get('password')?.value;
  const confirm = control.get('confirmPassword')?.value;
  return password === confirm ? null : { passwordMismatch: true };
}

form = new FormGroup({
  password: new FormControl(''),
  confirmPassword: new FormControl('')
}, { validators: passwordMatch });
```

## Form State

```typescript
// Check form state
form.valid() // Is form valid?
form.invalid() // Is form invalid?
form.dirty() // Has form been modified?
form.pristine() // Is form unmodified?
form.touched() // Has form been touched?
form.untouched() // Is form untouched?

// Control state
email.errors() // Validation errors
email.hasError('required')
email.hasError('email')
```

## Displaying Errors

```typescript
@Component({
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="email" />
      @if (email.invalid() && email.touched()) {
        <div class="error">
          @if (email.hasError('required')) {
            <p>Email is required</p>
          }
          @if (email.hasError('email')) {
            <p>Invalid email format</p>
          }
        </div>
      }
      <button [disabled]="form.invalid()">Submit</button>
    </form>
  `
})
```

## Summary

- **FormControl** - Single form field
- **FormGroup** - Group of controls
- **Validators** - Built-in and custom
- **Form State** - Valid, dirty, touched
- **Signals** - Reactive form values

