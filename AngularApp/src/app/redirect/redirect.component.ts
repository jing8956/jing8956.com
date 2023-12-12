import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-redirect',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './redirect.component.html',
  styleUrl: './redirect.component.scss'
})
export class RedirectComponent implements OnInit {

  url: string | undefined

  constructor(
    private meta: Meta,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit() {
    this.meta.addTags([
      { name: 'robots', content: 'noindex' },
    ]);
    const url = this.route.snapshot.data["url"];
    if (url) {
      location.replace(url);
      setTimeout(() => this.url = url, 3000);
    }
    else {
      this.router.navigate(['/not-found'])
    }
  }

}
