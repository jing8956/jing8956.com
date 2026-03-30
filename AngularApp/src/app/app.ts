import { Component, inject } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import AnimeWallpaper from './anime-wallpaper';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export default class App {
  readonly animeWallpaper = inject(AnimeWallpaper);

}
