import { TestBed } from '@angular/core/testing';

import { CipaTokenService } from './cipa-token.service';

describe('CipaTokenService', () => {
  let service: CipaTokenService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CipaTokenService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
