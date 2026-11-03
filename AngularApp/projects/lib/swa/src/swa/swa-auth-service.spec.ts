import { TestBed } from '@angular/core/testing';

import { SwaAuthService } from './swa-auth-service';

describe('SwaAuthService', () => {
  let service: SwaAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SwaAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
