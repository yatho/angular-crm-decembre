import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'crm-dummy',
  styleUrl: './dummy.scss',
  templateUrl: './dummy.html',
})
export class Dummy {
  public readonly label = input('');
  public readonly clicked = output<string>();

  onClicked(event: MouseEvent): void {
    console.log('Button clicked', event);
    // Emit the label with a random string
    this.clicked.emit(this.label() + 'a random string');
  }
}
