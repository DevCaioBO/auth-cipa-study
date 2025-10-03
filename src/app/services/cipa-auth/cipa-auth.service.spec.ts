import { TestBed } from '@angular/core/testing';

import { CipaAuthService } from './cipa-auth.service';

describe('CipaAuthService', () => {
  let service: CipaAuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CipaAuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
