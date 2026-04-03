import { Component, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { map, of, catchError } from 'rxjs';
import Entity from '../entity';
import FriendsService from '../friends-service';

@Component({
  selector: 'app-list',
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export default class List {
  private readonly service = inject(FriendsService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly friends = this.service.friends;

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

  onDrop(event: DragEvent, dropIndex: number, friendsList: Entity[]) {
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

    this.service.put(newOrder)
      .subscribe({
        next: res => {
          if (!res.ok) {
            console.error('Failed to save friends: ', res.status);
            return;
          }
          this.friends.set(newOrder);
        },
        error: err => {
          console.error('Error saving friends', err);
        }
      });
  }

  onRowClick(index: number) {
    // navigate to child route ':index'
    this.router.navigate([index], { relativeTo: this.route });
  }
}
