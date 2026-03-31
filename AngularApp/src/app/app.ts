import { Component, inject } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import AnimeWallpaperService from './anime-wallpaper-service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export default class App {
  readonly animeWallpaper = inject(AnimeWallpaperService);

}
