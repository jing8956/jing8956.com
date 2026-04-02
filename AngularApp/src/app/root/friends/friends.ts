import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';
import environment from '../../../environments/environment';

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
  readonly friends = httpResource<Friend[]>(
    () => `${environment.apiUrl}/api/state/friends`,
    { defaultValue: [] }
  );
}
