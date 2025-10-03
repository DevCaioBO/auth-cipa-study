import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function passwordValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value || '';

    const errors: ValidationErrors = {};

    if (value.length < 6) {
      errors['minlength'] = true;
    }
    if (!/[a-z]/.test(value)) {
      errors['missingLowercase'] = true;
    }
    if (!/[A-Z]/.test(value)) {
      errors['missingUppercase'] = true;
    }
    if (!/[0-9]/.test(value)) {
      errors['missingNumber'] = true;
    }
    if (!/[!@#$%^&*]/.test(value)) {
      errors['missingSpecial'] = true;
    }

    return Object.keys(errors).length > 0 ? errors : null;
  };
}