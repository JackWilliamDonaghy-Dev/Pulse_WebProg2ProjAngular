import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { AuthCustomService } from './auth-custom';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const authService = inject(AuthCustomService);

    const apiUri = 'http://localhost:3000/api/v1';

    const jwt = authService.token;

    const authRequest = req.url.startsWith(`${apiUri}/`) && jwt
        ? req.clone({
            setHeaders: {
                Authorization: `Bearer ${jwt}`
            }
        })
        : req;

    return next(authRequest).pipe(
        catchError(err => {
            if (err.status === 401 && jwt && req.url.startsWith(`${apiUri}/`)) {
                authService.logout();
            }

            return throwError(() => err);
        })
    );
};