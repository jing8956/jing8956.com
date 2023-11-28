import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { AnimeWallpaperService } from './anime-wallpaper.service';
import { UpdateService } from './update.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  constructor(public animeWallpaper: AnimeWallpaperService, update: UpdateService) { }
}
