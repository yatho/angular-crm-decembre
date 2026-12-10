import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Authentication } from '../login/authentication';

export const jwtInterceptor: HttpInterceptorFn = (req, next) => {
  const isApiRequest = req.url.startsWith(`/api/`);
  const token = inject(Authentication).token;

  // No token, or not our API: send the request untouched
  if (!token || !isApiRequest) {
    return next(req);
  }
  // A request is immutable: we clone it
  return next(req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
