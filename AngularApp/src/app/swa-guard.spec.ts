import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { swaGuard } from './swa-guard';

describe('swaGuard', () => {
  const executeGuard: CanActivateFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => swaGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
