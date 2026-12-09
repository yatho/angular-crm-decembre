import { Component, signal } from '@angular/core';
import { Login } from './login/login';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Login, RouterOutlet, MatToolbar],
  selector: 'crm-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-crm');
}
