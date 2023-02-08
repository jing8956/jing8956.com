import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  establishmentDate = new Date("2019-03-05T05:28:10Z")
  afterDays = Math.floor((new Date().getTime() - this.establishmentDate.getTime()) / (1000 * 3600 * 24))
}
