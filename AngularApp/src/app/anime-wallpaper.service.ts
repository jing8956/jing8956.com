import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { of, map, catchError, Observable } from 'rxjs';

const imageUrl = 'https://i.moeacg.cn/img-bg.php';
const fallbackImage = '/assets/热度似乎过了，那就来点win11娘.webp';

@Injectable({
  providedIn: 'root'
})
export class AnimeWallpaperService {

  constructor(private http: HttpClient)
  {
    this.refresh();
  }

  image: string | null = null;

  get enabled(): boolean { return localStorage.getItem('settings.enableAnimeWallpaper') === '' }
  set enabled(value: boolean) {
    if (value) {
      localStorage.setItem('settings.enableAnimeWallpaper', '');
    }
    else {
      localStorage.removeItem('settings.enableAnimeWallpaper');
    }

    this.refresh();
  }

  refresh() {
    if (this.enabled) {
      this.http.get(imageUrl, { observe: "response", responseType: "blob" })
        .pipe(
          map(response => response.url),
          catchError((_err, _caught) => of(fallbackImage)))
        .subscribe(url => this.image = `url(${url})`)
    }
    else {
      this.image = null;
    }
  }
}
