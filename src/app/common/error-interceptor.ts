import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { Authentication } from '../login/authentication';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const authentication = inject(Authentication);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: unknown) => {
      const isLoginCall = req.url.endsWith('/auth/login');
      if (error instanceof HttpErrorResponse && error.status === 401 && !isLoginCall) {
        authentication.disconnect(); // the session is not valid anymore
        void router.navigate(['/login']);
      }
      return throwError(() => error); // always re-throw: the caller decides what to show
    }),
  );
};
