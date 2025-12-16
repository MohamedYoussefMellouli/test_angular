import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserListMohamedYoussefMellouliComponent } from './user-list-mohamedyoussef_mellouli.component';

describe('UserListMohamedYoussefMellouliComponent', () => {
  let component: UserListMohamedYoussefMellouliComponent;
  let fixture: ComponentFixture<UserListMohamedYoussefMellouliComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserListMohamedYoussefMellouliComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserListMohamedYoussefMellouliComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
