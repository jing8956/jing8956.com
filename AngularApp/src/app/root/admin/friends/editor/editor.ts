import { Component, inject, signal, computed, linkedSignal, effect } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormRoot, FormField, disabled, form, required } from '@angular/forms/signals';
import FriendsService from '../friends-service';
import { toModel, toEntity, emptyModel } from './model';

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
  selector: 'app-editor',
  imports: [FormRoot, FormField, RouterLink],
  templateUrl: './editor.html',
  styleUrl: './editor.scss',
})
export default class Editor {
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
      disabled(path, () => this.service.friends.isLoading());
    },
    {
      submission: {
        action: async () => this.submitToServer(),
      }
    }
  );

  private readonly submitting = signal(false);

  readonly canSubmit = computed(() => {
    if (this.submitting()) return false;

    const form = this.form();
    return form.dirty() && form.valid();
  });

  private submitToServer() {
    this.submitting.set(true);

    let entities = this.entities();
    const entity = this.entity();

    const index = this.index();
    insertOrReplace(entities, index, entity);

    this.service.put(entities)
      .subscribe({
        next: response => {
          if (response.ok) {
            this.router.navigate(['../'], { relativeTo: this.route });
            return;
          }

          console.error('Failed to submit friend', response);
          this.submitting.set(false);
        },
        error: err => {
          console.error('Failed to submit friend', err);
          this.submitting.set(false);
        }
      });
  }
}
