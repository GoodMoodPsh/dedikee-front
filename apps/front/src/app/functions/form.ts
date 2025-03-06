import { AbstractControl, ValidatorFn } from '@angular/forms';
import { Observable, startWith } from 'rxjs';

export function valueChangesWithInitial<T>(
  control: AbstractControl<T>
): Observable<T> {
  return control.valueChanges.pipe(startWith(control.value));
}

export function updateValidators(
  control: AbstractControl,
  validators: ValidatorFn[] = []
): void {
  control.setValidators(validators);
  control.updateValueAndValidity();
}
