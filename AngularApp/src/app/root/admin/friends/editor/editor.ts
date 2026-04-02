import { Component, inject, computed, linkedSignal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormRoot, FormField, disabled, form, required } from '@angular/forms/signals';
import { Friend, FriendsService } from '../friends-service';

interface Model {
  id: string
  avatar: string
  backgroundEnabled: boolean,
  background: string
  websiteUrl: string
  websiteTitle: string
  summary: string
}

const emptyModel: Model = {
  id: '',
  avatar: '',
  backgroundEnabled: false,
  background: '#000',
  websiteUrl: '',
  websiteTitle: '',
  summary: ''
}

function toModel(friend: Friend): Model {
  return {
    id: friend.id,
    avatar: friend.avatar,
    backgroundEnabled: !!friend.background,
    background: friend.background || '#000',
    websiteUrl: friend.websiteUrl,
    websiteTitle: friend.websiteTitle,
    summary: friend.summary
  };
}

function toEntity(model: Model): Friend {
  return {
    id: model.id,
    avatar: model.avatar,
    background: model.backgroundEnabled ? model.background : undefined,
    websiteUrl: model.websiteUrl,
    websiteTitle: model.websiteTitle,
    summary: model.summary
  }
}

@Component({
  selector: 'app-editor',
  imports: [FormRoot, FormField, RouterLink],
  templateUrl: './editor.html',
  styleUrl: './editor.scss',
})
export default class Editor {
  private route = inject(ActivatedRoute);
  private service = inject(FriendsService);

  readonly friendIndex = this.route.snapshot.paramMap.get('index');

  readonly friend = linkedSignal({
    source: this.service.friends.value,
    computation: (friends) => {
      if (!this.friendIndex) return null;
      const index = parseInt(this.friendIndex, 10);
      if (Number.isNaN(index)) return null;
      if (index < 0) return null;

      return friends[index];
    }
  });

  private readonly model = linkedSignal({
    source: this.friend,
    computation: (friend) => friend ? toModel(friend) : emptyModel
  });

  readonly friendForm = form(this.model, (schemaPath) => {
    required(schemaPath.id, { message: '用户名必须填写' });
    required(schemaPath.avatar, { message: '头像必须填写' });
    required(schemaPath.websiteUrl, { message: '网站 URL 必须填写' });
    required(schemaPath.websiteTitle, { message: '网站标题必须填写' });
    required(schemaPath.summary, { message: '简介必须填写' });
    disabled(schemaPath, () => this.service.friends.isLoading())
  }, {
    submission: {
      action: async () => this.submitToServer(),
    }
  });

  readonly canSubmit = computed(() => {
    const form = this.friendForm();
    return form.dirty() && form.valid();
  });

  private submitToServer() {
    const model = this.model();
    const friend: Friend = toEntity(model);
    console.log('Submitting friend', friend);
  }
}
