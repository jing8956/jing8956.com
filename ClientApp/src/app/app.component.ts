import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { of, map, catchError } from 'rxjs';

const imageUrl = 'https://i.moeacg.cn/img-bg.php';
const fallbackImage = '/assets/热度似乎过了，那就来点win11娘.webp';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  backgroundImage: string | null = null;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
    if (localStorage.getItem('settings.enableWallpaper') === '') {
      this.http.get(imageUrl, { observe: "response", responseType: "blob" })
        .pipe(
          map(response => response.url),
          catchError((_err, _caught) => of(fallbackImage))
        ).subscribe(url => this.backgroundImage = `url(${url})`);
    }
  }

}
