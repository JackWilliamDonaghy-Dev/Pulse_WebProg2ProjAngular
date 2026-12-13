import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';

import { AuthCustomService } from './auth-custom';

describe('AuthCustomService', () => {
  let service: AuthCustomService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(AuthCustomService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
