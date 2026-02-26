# Day 9: Exercise Solutions - Signal Forms Part 1 ✅

## Exercise 1: Login Form
```typescript
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="email" placeholder="Email" />
      @if (email.invalid() && email.touched()) {
        <div class="error">
          @if (email.hasError('required')) { <p>Email required</p> }
          @if (email.hasError('email')) { <p>Invalid email</p> }
        </div>
      }
      
      <input type="password" formControlName="password" placeholder="Password" />
      @if (password.invalid() && password.touched()) {
        <div class="error">
          @if (password.hasError('required')) { <p>Password required</p> }
        </div>
      }
      
      <button [disabled]="form.invalid()">Login</button>
    </form>
  `
})
export class LoginComponent {
  form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required])
  });
  
  get email() { return this.form.controls.email; }
  get password() { return this.form.controls.password; }
  
  onSubmit() {
    if (this.form.valid()) {
      console.log(this.form.value());
    }
  }
}
```

## Exercise 2: Registration Form
```typescript
@Component({
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="username" />
      <input formControlName="email" />
      <input type="password" formControlName="password" />
      <input type="password" formControlName="confirmPassword" />
      
      @if (form.hasError('passwordMismatch') && form.touched()) {
        <p class="error">Passwords don't match</p>
      }
      
      <button [disabled]="form.invalid()">Register</button>
    </form>
  `
})
export class RegisterComponent {
  form = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new FormControl('', [Validators.required])
  }, { validators: this.passwordMatchValidator });
  
  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { passwordMismatch: true };
  }
  
  onSubmit() {
    if (this.form.valid()) {
      console.log(this.form.value());
    }
  }
}
```

## Exercise 3: Profile Form with Async Validation
```typescript
@Component({
  template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()">
      <input formControlName="username" />
      @if (username.pending()) {
        <span>Checking availability...</span>
      }
      @if (username.hasError('usernameTaken')) {
        <span class="error">Username taken</span>
      }
      
      <input formControlName="bio" />
      <input type="file" (change)="onFileSelect($event)" />
      
      <button [disabled]="form.invalid() || form.pending()">Save</button>
    </form>
  `
})
export class ProfileFormComponent {
  private userService = inject(UserService);
  
  form = new FormGroup({
    username: new FormControl('', {
      validators: [Validators.required],
      asyncValidators: [this.usernameValidator.bind(this)]
    }),
    bio: new FormControl(''),
    avatar: new FormControl(null)
  });
  
  get username() { return this.form.controls.username; }
  
  usernameValidator(control: AbstractControl): Observable<ValidationErrors | null> {
    return this.userService.checkUsername(control.value).pipe(
      map(available => available ? null : { usernameTaken: true }),
      catchError(() => of(null))
    );
  }
  
  onFileSelect(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    this.form.patchValue({ avatar: file });
  }
  
  onSubmit() {
    if (this.form.valid()) {
      console.log(this.form.value());
    }
  }
}
```

## Summary
- FormControl and FormGroup
- Built-in validators
- Custom validators
- Async validators
- Form state (valid, dirty, touched)
- Error display

