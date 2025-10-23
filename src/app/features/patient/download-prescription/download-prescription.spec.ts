import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DownloadPrescription } from './download-prescription';

describe('DownloadPrescription', () => {
  let component: DownloadPrescription;
  let fixture: ComponentFixture<DownloadPrescription>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DownloadPrescription]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DownloadPrescription);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
