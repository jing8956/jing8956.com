import { Injectable, inject } from '@angular/core';
import { HttpClient, httpResource, HttpHeaders } from '@angular/common/http';
import Entity from './entity';
import environment from '../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export default class FriendsService {
  private readonly httpClient = inject(HttpClient);
  private endpoint = `${environment.apiUrl}/api/state/friends`;

  readonly friends = httpResource<Entity[]>(() => this.endpoint, { defaultValue: [] });

  put(friends: Entity[]) {
    return this.httpClient.put(this.endpoint, friends, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      observe: 'response' as const
    });
  }
}
