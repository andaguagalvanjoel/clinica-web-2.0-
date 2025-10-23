import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PatientRoutingModule } from './patient-routing-module';
import { Menu } from './menu/menu';
import { Profile } from './profile/profile';
import { Appointments } from './appointments/appointments';
import { RequestAppointment } from './request-appointment/request-appointment';
import { ConfirmAppointment } from './confirm-appointment/confirm-appointment';
import { History } from './history/history';
import { LabResults } from './lab-results/lab-results';
import { DownloadPrescription } from './download-prescription/download-prescription';


@NgModule({
  declarations: [
    Menu,
    Profile,
    Appointments,
    RequestAppointment,
    ConfirmAppointment,
    History,
    LabResults,
    DownloadPrescription
  ],
  imports: [
    CommonModule,
    PatientRoutingModule
  ]
})
export class PatientModule { }
