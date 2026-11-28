import { TestBed } from '@angular/core/testing';

import { UuIdService } from './uu-id.service';

describe('UuIdService', () => {
  let service: UuIdService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UuIdService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
