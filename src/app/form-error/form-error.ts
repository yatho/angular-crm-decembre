import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Component({
  selector: 'crm-form-error',
  imports: [],
  templateUrl: './form-error.html',
  styleUrl: './form-error.scss',
  // Eager: the control's `touched` / `valid` state changes without any input change,
  // so the default OnPush strategy would not refresh this view.
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class FormError {
  readonly field = input<AbstractControl | undefined>(undefined);

  readonly errorMessages = input<
    | {
        [key: string]: string;
      }
    | undefined
  >(undefined);

  isError(): boolean {
    const field = this.field();
    return !!field && field.touched && !field.valid;
  }

  get errors(): string[] {
    // `errors` is null when the field is valid: always fall back to an empty object
    return Object.keys(this.field()?.errors ?? {}).map((key) => {
      const errorMessages = this.errorMessages();
      return errorMessages?.[key] ? errorMessages?.[key] : `Missing message for ${key}`;
    });
  }
}
