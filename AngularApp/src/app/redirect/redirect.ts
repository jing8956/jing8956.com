import { Component, inject } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-redirect',
  imports: [],
  templateUrl: './redirect.html',
  styleUrl: './redirect.scss',
})
export default class Redirect {
  private readonly meta = inject(Meta);
  private readonly route = inject(ActivatedRoute);

  readonly url = this.route.snapshot.data["url"];

  constructor() {
    this.meta.addTags([
      { name: 'robots', content: 'noindex' },
    ]);
    location.replace(this.url);
  }
}
