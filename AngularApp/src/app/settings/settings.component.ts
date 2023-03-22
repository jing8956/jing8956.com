import { Component } from '@angular/core';
import { AnimeWallpaperService } from '../anime-wallpaper.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  constructor(public animeWallpaper: AnimeWallpaperService) { }
}
