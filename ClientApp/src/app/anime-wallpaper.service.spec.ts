import { TestBed } from '@angular/core/testing';

import { AnimeWallpaperService } from './anime-wallpaper.service';

describe('AnimeWallpaperService', () => {
  let service: AnimeWallpaperService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AnimeWallpaperService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
