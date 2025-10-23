import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmAppointment } from './confirm-appointment';

describe('ConfirmAppointment', () => {
  let component: ConfirmAppointment;
  let fixture: ComponentFixture<ConfirmAppointment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConfirmAppointment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfirmAppointment);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
