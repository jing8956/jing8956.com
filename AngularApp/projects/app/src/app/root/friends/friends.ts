import { Component } from '@angular/core';
import { httpResource } from '@angular/common/http';

import Dto from './DtoItem';
import Card from './card/card';

@Component({
  selector: 'app-friends',
  imports: [Card],
  templateUrl: './friends.html',
  styleUrl: './friends.scss',
})
export default class Friends {
  readonly friends = httpResource<Dto[]>(
    () => '/api/state/friends',
    { defaultValue: [] }
  );
}
