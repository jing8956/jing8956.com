import { Injectable, inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivate,
  CanActivateChild,
  GuardResult,
  MaybeAsync,
  RouterStateSnapshot,
  Router
} from '@angular/router';
import SwaAuthService from './swa-auth-service';
import { map, catchError, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export default class SwaGuard implements CanActivate, CanActivateChild {
  private readonly authService = inject(SwaAuthService);
  private readonly router = inject(Router);

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): MaybeAsync<GuardResult> {
    const roles = route.data['requireRoles'] as string | undefined;

    return this.authService.getMe().pipe(
      map(user => {
        if (user) {
          return !roles || user.userRoles.includes(roles);
        } else {
          return this.router.parseUrl(`/.auth/aad?post_login_redirect_uri=${state.url}`);
        }
      }),
      catchError(err => {
        const url = this.router.parseUrl(`/.auth/aad?post_login_redirect_uri=${state.url}`);
        return of(url);
      })
    );
  }

  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot,
  ): MaybeAsync<GuardResult> {
    return true;
  }

}
