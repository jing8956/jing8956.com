import { Component, inject } from '@angular/core';
import { HttpClient, httpResource, HttpHeaders } from '@angular/common/http';
import { lastValueFrom } from 'rxjs';
import environment from '../../../../environments/environment';

interface Friend {
  id: string
  avatar: string
  background: string | undefined
  websiteUrl: string
  websiteTitle: string
  summary: string
}

@Component({
  selector: 'app-friends',
  imports: [],
  templateUrl: './friends.html',
  styleUrl: './friends.scss',
})
export default class Friends {
  private readonly httpClient = inject(HttpClient);

  private endpoint = `${environment.apiUrl}/api/friends`;

  readonly friends = httpResource<Friend[]>(() => this.endpoint, { defaultValue: [] });

  // index of the row being dragged
  private dragSrcIndex = -1;

  onDragStart(event: DragEvent, index: number) {
    this.dragSrcIndex = index;
    try {
      event.dataTransfer?.setData('text/plain', String(index));
      event.dataTransfer!.effectAllowed = 'move';
    } catch {
      // ignore
    }
  }

  onDragOver(event: DragEvent) {
    // allow drop
    event.preventDefault();
    if (event.dataTransfer) {
      event.dataTransfer.dropEffect = 'move';
    }
  }

  async onDrop(event: DragEvent, dropIndex: number, friendsList: Friend[]) {
    event.preventDefault();

    let src = this.dragSrcIndex;
    if (src < 0) {
      const data = event.dataTransfer?.getData('text/plain');
      if (data) {
        const parsed = parseInt(data, 10);
        if (!Number.isNaN(parsed)) src = parsed;
      }
    }

    if (src < 0 || src === dropIndex) {
      this.dragSrcIndex = -1;
      return;
    }

    // create new ordered array
    const newOrder = friendsList.slice();
    const [moved] = newOrder.splice(src, 1);
    newOrder.splice(dropIndex, 0, moved);

    // send updated order to backend using Angular HttpClient
    try {
      const res = await lastValueFrom(
        this.httpClient.put(`${environment.apiUrl}/api/state/friends`, newOrder, {
          headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
          observe: 'response' as const,
        })
      );

      if (!res.ok) {
        console.error('Failed to save friends order', res.status, res.body);
      } else {
        // try to update local resource if possible
        try {
          const anyFriends: any = this.friends;
          if (typeof anyFriends.mutate === 'function') {
            anyFriends.mutate(() => newOrder);
          }
        } catch {
          // ignore if mutate not available
        }
      }
    } catch (err) {
      console.error('Error saving friends order', err);
    } finally {
      this.dragSrcIndex = -1;
    }
  }

}
