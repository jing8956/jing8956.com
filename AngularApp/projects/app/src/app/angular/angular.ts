import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-angular',
  imports: [],
  templateUrl: './angular.html',
  styleUrl: './angular.scss',
})
export default class Angular {
    protected readonly title = signal('app');
}
