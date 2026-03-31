import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, httpResource } from '@angular/common/http';
import { map, of } from 'rxjs';
import environment from '../environments/environment';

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
    environment.production ? undefined : testUser);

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
