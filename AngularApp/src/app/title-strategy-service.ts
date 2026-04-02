import { inject, Injectable } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

@Injectable()
export default class TitleStrategyService extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(snapshot) || this.title.getTitle();
    const isAdmin = snapshot.url?.startsWith('/admin') ?? false;
    if (isAdmin) {
      this.title.setTitle(`${pageTitle} (Admin) - jing8956.com`);
    } else {
      this.title.setTitle(`${pageTitle} - jing8956.com`);
    }
  }
}
