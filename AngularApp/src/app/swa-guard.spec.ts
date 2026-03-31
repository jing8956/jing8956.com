import { TestBed } from '@angular/core/testing';

import { SwaGuard } from './swa-guard';

describe('SwaGuard', () => {
  let guard: SwaGuard;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    guard = TestBed.inject(SwaGuard);
  });

  it('should be created', () => {
    expect(guard).toBeTruthy();
  });
});
