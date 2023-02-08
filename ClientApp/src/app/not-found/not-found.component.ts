import { Component } from '@angular/core';
import { Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-not-found',
  templateUrl: './not-found.component.html',
  styleUrls: ['./not-found.component.scss']
})
export class NotFoundComponent {
  now = new Date();
  constructor(private metaTagService: Meta) { }
  ngOnInit() {
    this.metaTagService.addTags([
      { name: 'robots', content: 'noindex' },
    ]);
  }
}
