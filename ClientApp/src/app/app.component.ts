import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { AnimeWallpaperService } from './anime-wallpaper.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(public animeWallpaper: AnimeWallpaperService) { }
}
