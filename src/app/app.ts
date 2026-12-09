import { Component, signal } from '@angular/core';
import { Login } from './login/login';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterOutlet } from '@angular/router';
import { Dummy } from './dummy/dummy';

@Component({
  imports: [Login, RouterOutlet, MatToolbar, Dummy],
  selector: 'crm-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-crm');

  onDummyClicked(eventVal: string): void {
    console.log('Dummy clicked', eventVal);
  }
}
