import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IssuePrescription } from './issue-prescription';

describe('IssuePrescription', () => {
  let component: IssuePrescription;
  let fixture: ComponentFixture<IssuePrescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IssuePrescription]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IssuePrescription);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
