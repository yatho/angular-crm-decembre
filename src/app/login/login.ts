import { Component, DestroyRef, inject, signal } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatError, MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { Autofocus } from '../shared/autofocus';
import { Authentication } from './authentication';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { form, FormField, FormRoot, minLength, required, validate } from '@angular/forms/signals';

type LoginData = {
  email: string;
  password: string;
};

@Component({
  imports: [MatFormField, MatInput, MatLabel, MatButton, Autofocus, FormField, FormRoot, MatError],
  selector: 'crm-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  private readonly authentService = inject(Authentication);
  private readonly router = inject(Router);

  constructor() {
    this.authentService.disconnect();
  }

  loginModel = signal<LoginData>({
    email: '',
    password: '',
  });
  loginForm = form(
    this.loginModel,
    (schemaPath) => {
      required(schemaPath.email, { message: 'Email is required' });
      minLength(schemaPath.email, 3, { message: 'Email must be at least 3 characters long' });
      required(schemaPath.password, { message: 'Password is required' });
      validate(schemaPath.password, (value) => {
        const val = value.value();
        if (val.length < 5)
          return { kind: 'checkPassword', message: 'Password must be at least 5 characters long' };
        return null;
      });
    },
    {
      submission: {
        action: async () => this.login(),
      },
    },
  );

  async login() {
    const { email, password } = this.loginModel();
    try {
      await firstValueFrom(this.authentService.authentUser(email, password));
    } catch {
      return { kind: 'credentials', message: 'Wrong e-mail or password.' };
    }
    await this.router.navigateByUrl('/home');
    return;
  }
}
