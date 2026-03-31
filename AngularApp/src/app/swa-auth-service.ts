import { Injectable, inject, signal, isDevMode } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';

interface SwaAuthClientPrincipal {
  identityProvider: string;
  userId: string;
  userDetails: string;
  userRoles: string[];
}

interface SwaAuthMeResponse {
  clientPrincipal: SwaAuthClientPrincipal | null;
}

const testUser: SwaAuthClientPrincipal = {
  "identityProvider": "test",
  "userId": "test",
  "userDetails": "test",
  "userRoles": [
    "administrator",
    "anonymous",
    "authenticated"
  ]
};

@Injectable({
  providedIn: 'root',
})
export default class SwaAuthService {
  private readonly httpClient = inject(HttpClient);
  readonly principal = signal<SwaAuthClientPrincipal | null | undefined>(
    !isDevMode() ? undefined : testUser);

  getUserPrincipal() {
    const principal = this.principal();
    if (principal !== undefined) {
      return principal;
    }

    const observable = this.httpClient.get<SwaAuthMeResponse>('/.auth/me')
      .pipe(
        map(response => response.clientPrincipal)
    );
    observable.subscribe(this.principal.set);

    return observable;
  }
}
