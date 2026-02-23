import { TestBed } from '@angular/core/testing';

import { New } from './new';

describe('New', () => {
  let service: New;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(New);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
