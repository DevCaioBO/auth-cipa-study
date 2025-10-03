// utils/passwordErrors.ts
import { AbstractControl } from '@angular/forms';

export function getPasswordError(control: AbstractControl | null): string | null {
  if (!control || !(control.touched || control.dirty)) return null;

  if (control.hasError('required')) {
    return 'A senha é obrigatória.';
  }
  if (control.hasError('minlength')) {
    return 'A senha deve ter pelo menos 6 caracteres.';
  }
  if (control.hasError('missingLowercase')) {
    return 'A senha deve conter pelo menos uma letra minúscula.';
  }
  if (control.hasError('missingUppercase')) {
    return 'A senha deve conter pelo menos uma letra maiúscula.';
  }
  if (control.hasError('missingNumber')) {
    return 'A senha deve conter pelo menos um número.';
  }
  if (control.hasError('missingSpecial')) {
    return 'A senha deve conter pelo menos um caractere especial (!@#$%^&*).';
  }

  return null;
}
