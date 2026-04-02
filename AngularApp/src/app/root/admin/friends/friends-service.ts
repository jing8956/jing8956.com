import { Injectable, inject } from '@angular/core';
import { HttpClient, httpResource, HttpHeaders } from '@angular/common/http';
import { map, of, catchError } from 'rxjs';
import environment from '../../../../environments/environment';

export interface Friend {
  id: string
  avatar: string
  background: string | undefined
  websiteUrl: string
  websiteTitle: string
  summary: string
}

@Injectable({
  providedIn: 'root',
})
export class FriendsService {
  private readonly httpClient = inject(HttpClient);
  private endpoint = `${environment.apiUrl}/api/state/friends`;

  readonly friends = httpResource<Friend[]>(() => this.endpoint, { defaultValue: [] });

  put(friends: Friend[]) {
    return this.httpClient.put(this.endpoint, friends, {
      headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
      observe: 'response' as const
    }).pipe(
      map(res => res.ok),
      catchError(err => {
        console.error('Error saving friends', err);
        return of(false);
      })
    );
  }
}
