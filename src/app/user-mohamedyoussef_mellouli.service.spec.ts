import { TestBed } from '@angular/core/testing';

import { UserMohmaedYoussefMellouli } from './user-mohamedyoussef_mellouli.service';

describe('UserMohmaedYoussefMellouli', () => {
  let service: UserMohmaedYoussefMellouli;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UserMohmaedYoussefMellouli);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
