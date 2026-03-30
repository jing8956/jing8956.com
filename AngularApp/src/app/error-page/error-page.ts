import { Component, inject, OnDestroy } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-error-page',
  imports: [],
  templateUrl: './error-page.html',
  styleUrl: './error-page.scss',
})
export default class ErrorPage implements OnDestroy {
  private readonly meta = inject(Meta);
  private readonly route = inject(ActivatedRoute);

  readonly title = toSignal(this.route.title);
  readonly now = new Date();

  constructor() {
    this.meta.addTags([
      { name: 'robots', content: 'noindex' },
    ]);
  }

  ngOnDestroy(): void {
    this.meta.removeTag('name="robots"');
  }
}
