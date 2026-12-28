import { AbstractControl, ValidationErrors, Validators } from '@angular/forms';

/** 8-30 characters with an upper and lower case letter, a number and a symbol. */
export const passwordPattern = Validators.pattern(
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[#$@!%&|?\\/<>~"';:*])[A-Za-z\d#$@!%&|?\\/<>~"';:*]{8,30}$/,
);

/** For a group with `password` and `confirmPassword` controls. */
export const passwordsMatch = (
  group: AbstractControl,
): ValidationErrors | null =>
  group.get('password').value === group.get('confirmPassword').value
    ? null
    : { mismatch: true };
