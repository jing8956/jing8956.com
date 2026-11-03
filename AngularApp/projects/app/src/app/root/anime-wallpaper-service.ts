import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { of, map, catchError } from 'rxjs';

const imageUrl = 'https://i.moeacg.cn/img-bg.php';
const fallbackUrl = '/assets/热度似乎过了，那就来点win11娘.webp';

@Injectable(
  { providedIn: 'root' }
)
export default class AnimeWallpaperService {
  private readonly http = inject(HttpClient);

  constructor() {
    this.refresh();
  }

  public get enabled() {
    return localStorage.getItem('settings.enableAnimeWallpaper') === '';
  }
  public set enabled(value: boolean) {
    if (value) {
      localStorage.setItem('settings.enableAnimeWallpaper', '');
    }
    else {
      localStorage.removeItem('settings.enableAnimeWallpaper');
    }

    this.refresh();
  }

  private refresh() {
    if (!this.enabled) {
      this.image.set(null);
    }
    else {
      this.http.get(imageUrl, { observe: "response", responseType: "blob" })
        .pipe(
          map(response => response.url),
          catchError((_err, _caught) => of(fallbackUrl)),
          map(url => `url(${url}`)
        )
        .subscribe(url => this.image.set(url));
    }
  }

  readonly image = signal<string | null>(null);
}
