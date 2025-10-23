import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterDiagnosis } from './register-diagnosis';

describe('RegisterDiagnosis', () => {
  let component: RegisterDiagnosis;
  let fixture: ComponentFixture<RegisterDiagnosis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RegisterDiagnosis]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterDiagnosis);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
