import { TestBed } from '@angular/core/testing';

import { InpectionService } from './inpection.service';

describe('InpectionService', () => {
  let service: InpectionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InpectionService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
