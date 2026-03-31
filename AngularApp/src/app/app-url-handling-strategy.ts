import { Injectable } from '@angular/core';
import { UrlHandlingStrategy, UrlTree } from '@angular/router';

@Injectable()
export default class AppUrlHandlingStrategy implements UrlHandlingStrategy {
  shouldProcessUrl(url: UrlTree): boolean {
    const s = url.toString();
    console.log('[AppUrlHandlingStrategy]: ' + s);
    console.log('[AppUrlHandlingStrategy]: ' + !s.startsWith('/.auth'));
    return !s.startsWith('/.auth');
  }

  extract(url: UrlTree): UrlTree {
    return url;
  }

  merge(newUrlPart: UrlTree, rawUrl: UrlTree): UrlTree {
    return newUrlPart;
  }
}
