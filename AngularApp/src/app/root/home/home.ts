import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [DatePipe],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export default class Home {
  readonly establishmentDate = new Date('2019-03-05T05:28:10Z');
  afterDays = Math.floor(
    (new Date().getTime() - this.establishmentDate.getTime()) / (1000 * 3600 * 24),
  );
}
