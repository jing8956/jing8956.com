import { TestBed } from '@angular/core/testing';

import { AppUrlHandlingStrategy } from './app-url-handling-strategy';

describe('AppUrlHandlingStrategy', () => {
  let service: AppUrlHandlingStrategy;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AppUrlHandlingStrategy);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
