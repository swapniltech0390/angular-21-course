# Day 10: Q&A - Signal Forms Part 2 🤔

## Q1: What's a FormArray?

**A**: A form control that holds an array of controls (for dynamic fields).

## Q2: How do I add/remove form array items?

**A**: `formArray.push(control)` and `formArray.removeAt(index)`

## Q3: What are custom validators?

**A**: Functions that return validation errors or null.

## Q4: How do I create async validators?

**A**: Return Promise or Observable from validator function.

## Q5: What's cross-field validation?

**A**: Validation that depends on multiple fields (e.g., password confirmation).

## Q6: How do I create nested forms?

**A**: Use FormGroup within FormGroup.

## Q7: Can I validate on blur instead of change?

**A**: Yes, set updateOn: 'blur' in form config.

## Q8: How do I handle conditional validation?

**A**: Add/remove validators dynamically based on conditions.

## Q9: What's the difference between setValue and patchValue?

**A**: setValue requires all fields. patchValue allows partial updates.

## Q10: How do I create a form builder?

**A**: Use FormBuilder service for cleaner syntax.

