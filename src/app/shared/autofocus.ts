import { afterNextRender, Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[crmAutofocus]',
})
export class Autofocus {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  constructor() {
    // runs once the element is really in the DOM
    afterNextRender(() => this.host.focus());
  }
}
