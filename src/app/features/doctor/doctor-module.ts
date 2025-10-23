import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { DoctorRoutingModule } from './doctor-routing-module';
import { Menu } from './menu/menu';
import { Appointments } from './appointments/appointments';
import { PatientRecord } from './patient-record/patient-record';
import { RegisterDiagnosis } from './register-diagnosis/register-diagnosis';
import { IssuePrescription } from './issue-prescription/issue-prescription';
import { HistoryView } from './history-view/history-view';


@NgModule({
  declarations: [
    Menu,
    Appointments,
    PatientRecord,
    RegisterDiagnosis,
    IssuePrescription,
    HistoryView
  ],
  imports: [
    CommonModule,
    DoctorRoutingModule
  ]
})
export class DoctorModule { }
