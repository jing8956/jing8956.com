import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import AnimeWallpaper from '../anime-wallpaper';

@Component({
  selector: 'app-settings',
  imports: [FormsModule],
  templateUrl: './settings.html',
  styleUrl: './settings.scss',
})
export default class Settings {
  readonly animeWallpaper = inject(AnimeWallpaper);
}
