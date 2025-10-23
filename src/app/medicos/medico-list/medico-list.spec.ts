import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MedicoList } from './medico-list';

describe('MedicoList', () => {
  let component: MedicoList;
  let fixture: ComponentFixture<MedicoList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MedicoList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MedicoList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
