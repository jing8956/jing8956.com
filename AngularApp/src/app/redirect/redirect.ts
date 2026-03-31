import { Component, inject, OnInit } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-redirect',
  imports: [],
  templateUrl: './redirect.html',
  styleUrl: './redirect.scss',
})
export default class Redirect implements OnInit {
  private readonly meta = inject(Meta);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly url = this.route.snapshot.data['url'];

  constructor() {
    this.meta.addTags([
      { name: 'robots', content: 'noindex' },
    ]);
  }

  ngOnInit(): void {
    if (!this.url) {
      this.router.navigate(['/'], { replaceUrl: true });
      return;
    }

    try {
      const u = new URL(this.url);
      location.replace(u.toString());
    } catch {
      this.router.navigateByUrl(this.url).catch(() => this.router.navigate(['/']));
    }
  }
}
