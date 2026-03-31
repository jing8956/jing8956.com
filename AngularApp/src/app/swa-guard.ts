import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Observable, map } from 'rxjs';
import SwaAuthService from './swa-auth-service';

function MaybeAsyncMap<T, R>(result: T | Observable<T>, mapFn: (value: T) => R): R | Observable<R> {
  if (result instanceof Observable) {
    return result.pipe(map(mapFn));
  } else {
    return mapFn(result);
  }
}

const swaGuard: CanActivateFn = (route, state) => {
  const authService = inject(SwaAuthService);
  const roles = route.data['requireRoles'] as string | undefined;

  const principal = authService.getUserPrincipal();
  return MaybeAsyncMap(principal, user => {
    if (user) {
      return !roles || user.userRoles.includes(roles);
    } else {
      const router = inject(Router);
      return router.parseUrl(`/.auth/login/aad?post_login_redirect_uri=${state.url}`);
    }
  })
};

export default swaGuard;
