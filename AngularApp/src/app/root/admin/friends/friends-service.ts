import { Injectable, inject } from '@angular/core';
import { HttpClient, httpResource, HttpHeaders } from '@angular/common/http';

import Friend from '../../friends/DtoItem';
import environment from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export default class FriendsService {
  private readonly httpClient = inject(HttpClient);
  private endpoint = `${environment.apiUrl}/api/state/friends`;

  readonly friends = httpResource<Friend[]>(() => this.endpoint, { defaultValue: [] });

  put(friends: Friend[]) {
    return this.httpClient.put(this.endpoint, friends, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      observe: 'response' as const
    });
  }
}
