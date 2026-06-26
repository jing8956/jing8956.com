import { Component, inject } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import AnimeWallpaperService from './anime-wallpaper-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './root.html',
  styleUrl: './root.scss',
})
export default class Root {
  readonly animeWallpaper = inject(AnimeWallpaperService);
}
