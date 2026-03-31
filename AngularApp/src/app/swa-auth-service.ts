import { Injectable, inject } from '@angular/core';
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

@Injectable({
  providedIn: 'root',
})
export default class SwaAuthService {
  private readonly httpClient = inject(HttpClient);

  getMe() {
    return this.httpClient.get<SwaAuthMeResponse>('/.auth/me')
      .pipe(
        map(response => response.clientPrincipal)
      );
  }

}
