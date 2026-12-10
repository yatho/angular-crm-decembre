import { Component, signal } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatIcon } from '@angular/material/icon';
import { PhonePipe } from './common/phone-pipe';

@Component({
  imports: [RouterOutlet, MatToolbar, MatIcon, RouterLink, RouterLinkActive, PhonePipe],
  selector: 'crm-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-crm');
}
