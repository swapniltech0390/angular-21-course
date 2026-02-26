# Day 9: Q&A - Signal Forms Part 1 🤔

## Q1: What are Signal Forms?

**A**: Experimental Angular feature using signals for reactive forms (Angular 21+).

## Q2: How do I create a form control with signals?

**A**: `const name = formControl('initial value');`

## Q3: How do I add validation?

**A**: Pass validators: `formControl('', [Validators.required, Validators.email])`

## Q4: How do I check if a form is valid?

**A**: Use the valid signal: `myForm.valid()`

## Q5: What's the difference between dirty and touched?

**A**: Dirty = value changed. Touched = field was focused/blurred.

## Q6: How do I show validation errors?

**A**: Check errors signal: `control.errors()`

## Q7: Can I use signals with template-driven forms?

**A**: Signal forms are for reactive forms. Use reactive approach.

## Q8: How do I reset a form?

**A**: `form.reset()` or `control.setValue(initialValue)`

## Q9: What's form state?

**A**: Valid, invalid, pending, pristine, dirty, touched, untouched.

## Q10: Can I disable a form control?

**A**: Yes: `control.disable()` or `control.enable()`

