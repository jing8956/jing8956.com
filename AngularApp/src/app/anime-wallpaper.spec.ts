import { TestBed } from '@angular/core/testing';

import { AnimeWallpaper } from './anime-wallpaper';

describe('AnimeWallpaper', () => {
  let service: AnimeWallpaper;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AnimeWallpaper);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
