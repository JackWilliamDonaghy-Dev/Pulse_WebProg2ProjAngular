import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { AuthCustomService } from './auth-custom';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const authService = inject(AuthCustomService);

    const apiUri = environment.apiUri;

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