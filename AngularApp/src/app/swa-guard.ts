import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map } from 'rxjs';
import SwaAuthService from './swa-auth-service';

const swaGuard: CanActivateFn = (route, state) => {
  const authService = inject(SwaAuthService);
  const roles = route.data['requireRoles'] as string | undefined;

  return authService.getMe().pipe(
    map(user => {
      if (user) {
        return !roles || user.userRoles.includes(roles);
      } else {
        const router = inject(Router);
        return router.parseUrl(`/.auth/login/aad?post_login_redirect_uri=${state.url}`);
      }
    })
  );
};

export default swaGuard;
