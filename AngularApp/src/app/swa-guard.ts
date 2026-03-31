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

  const router = inject(Router);
  const loginUrl = `/.auth/login/aad?post_login_redirect_uri=${state.url}`;

  const principal = authService.getUserPrincipal();
  return MaybeAsyncMap(principal, user => {
    if (user) {
      if (!roles || user.userRoles.includes(roles)) { return true; }
      return router.parseUrl('/forbidden');
    } else {
      return router.parseUrl(loginUrl);
    }
  })
};

export default swaGuard;
