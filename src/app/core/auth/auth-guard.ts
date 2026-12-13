import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthCustomService } from './auth-custom';

export const authGuard: CanActivateFn = (_route, state) => {
    const authService = inject(AuthCustomService);
    const router = inject(Router);

    if (authService.isAuthenticated()) {
        return true;
    } else {
        return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url }
});
    }
};