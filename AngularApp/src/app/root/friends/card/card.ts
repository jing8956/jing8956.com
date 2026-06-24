import { Component, input } from '@angular/core';
import Dto from '../DtoItem';

@Component({
  selector: 'app-card',
  imports: [],
  templateUrl: './card.html',
  styleUrl: './card.scss',
})
export default class Card {

  dto = input.required<Dto>();

}
