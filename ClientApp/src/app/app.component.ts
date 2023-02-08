import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpEvent, HttpResponse } from '@angular/common/http';
import { Observable, of, map, catchError } from 'rxjs';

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
    if (localStorage.getItem('settings.disableWallpaper') === null) {
      this.http.get(imageUrl, { observe: "response", responseType: "blob" })
        .pipe(
          map(response => response.url),
          catchError((err, _caught) => {
            // TODO: send the error to remote logging infrastructure
            console.error(err); // log to console instead
            return of(fallbackImage)
          })
        ).subscribe(url => this.backgroundImage = `url(${url})`);
    }
  }

}
