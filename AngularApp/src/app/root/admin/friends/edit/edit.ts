import { Component, inject, signal, linkedSignal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormRoot, FormField, form, required } from '@angular/forms/signals';
import { toModel, toEntity, emptyModel } from './model';
import { firstValueFrom } from 'rxjs';

import FriendsService from '../friends-service';
import FriendCard from '../../../friends/card/card';

function insertOrReplace<T>(array: T[], index: number, item: T) {
  if (index < 0) {
    let insertAt = ~index;
    if (insertAt > array.length) insertAt = array.length;
    array.splice(insertAt, 0, item);
  } else if (index >= array.length) {
    array.push(item);
  } else {
    array[index] = item;
  }
}

@Component({
  selector: 'app-edit',
  imports: [FormRoot, FormField, RouterLink, FriendCard],
  templateUrl: './edit.html',
  styleUrl: './edit.scss',
})
export default class Edit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(FriendsService);

  private getIndex() {
    const indexValue = this.route.snapshot.paramMap.get('index');
    const index = parseInt(indexValue!, 10);
    return index;
  }
  readonly index = signal(this.getIndex());

  readonly friends = this.service.friends;
  readonly entities = this.friends.value;

  private readonly model = linkedSignal(() => {
    const index = this.index();
    if (index < 0) return emptyModel;

    const entities = this.entities();
    const entity = entities[index] ?? emptyModel;
    return toModel(entity);
  });

  readonly entity = linkedSignal({
    source: this.model,
    computation: (model) => toEntity(model),
  });

  readonly form = form(this.model,
    (path) => {
      required(path.id, { message: '用户名必须填写' });
      required(path.avatar, { message: '头像必须填写' });
      required(path.websiteUrl, { message: '网站 URL 必须填写' });
      required(path.websiteTitle, { message: '网站标题必须填写' });
      required(path.summary, { message: '简介必须填写' });
    },
    {
      submission: {
        action: async (field) => {
          let entities = this.entities();

          const model = field().value();
          const entity = toEntity(model);

          const index = this.index();
          insertOrReplace(entities, index, entity);

          const obs$ = this.service.put(entities);

          try
          {
            const response = await firstValueFrom(obs$);
            if (!response.ok)
            {
              const message = `Failed to submit friend, HTTP ${response.status}.`;
              return {kind: 'serverError', message};
            }
          }
          catch (err) {
            console.error('Failed to submit friend', err);
            return {kind: 'error', message: 'Failed to submit friend'};
          }

          this.router.navigate(['../'], { relativeTo: this.route });
          return;
        }
      }
    }
  );
  
}
