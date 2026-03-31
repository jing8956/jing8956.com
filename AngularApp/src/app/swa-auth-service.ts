import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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

  getMe() {
    if (environment.production) {
      return this.httpClient.get<SwaAuthMeResponse>('/.auth/me')
        .pipe(
          map(response => response.clientPrincipal)
        );
    } else {
      return of(testUser);
    }
  }

}
