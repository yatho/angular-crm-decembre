import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phone',
})
export class PhonePipe implements PipeTransform {
  transform(value: string | null, ...args: Array<string>): string {
    console.log('args', args);
    if (!value) {
      return '';
    }
    const digits = value.replace(/\D/g, '');
    // not a 10-digit number: return it untouched, a pipe must never hide data
    return digits.length === 10 ? digits.replace(/(\d{2})(?=\d)/g, '$1 ') : value;
  }
}
