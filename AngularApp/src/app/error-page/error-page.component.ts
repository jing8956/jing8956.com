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

  constructor(private metaTagService: Meta, private route: ActivatedRoute)
  {
    this.title = this.route.title
    this.now = new Date();
  }

  ngOnInit() {
    this.metaTagService.addTags([
      { name: 'robots', content: 'noindex' },
    ]);
  }
}
