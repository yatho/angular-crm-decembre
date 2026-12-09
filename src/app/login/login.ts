import { Component } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { FormError } from '../form-error/form-error';
import { Autofocus } from '../shared/autofocus';

function checkPassword(c: AbstractControl): ValidationErrors | null {
  if (c.value.length < 5) {
    return {
      checkPassword: 'Error : password is less than 5 characters',
    };
  }
  return null;
}
@Component({
  imports: [ReactiveFormsModule, MatFormField, MatInput, MatLabel, MatButton, FormError, Autofocus],
  selector: 'crm-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  loginForm = new FormGroup({
    username: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),
    password: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, checkPassword],
    }),
  });

  login() {
    console.log(this.loginForm.value);
  }
}
