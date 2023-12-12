import { Component } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-error-page',
  templateUrl: './error-page.component.html',
  styleUrls: ['./error-page.component.scss']
})
export class ErrorPageComponent {
  title: Observable<string | undefined>
  now: Date

  constructor(private meta: Meta, private route: ActivatedRoute)
  {
    this.title = this.route.title
    this.now = new Date();
  }

  ngOnInit() {
    this.meta.addTags([
      { name: 'robots', content: 'noindex' },
    ]);
  }
}
