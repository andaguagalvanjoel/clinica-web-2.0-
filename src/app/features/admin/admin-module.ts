import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AdminRoutingModule } from './admin-routing-module';
import { Dashboard } from './dashboard/dashboard';
import { ManageDoctors } from './manage-doctors/manage-doctors';
import { ManagePatients } from './manage-patients/manage-patients';
import { Reports } from './reports/reports';


@NgModule({
  declarations: [
    Dashboard,
    ManageDoctors,
    ManagePatients,
    Reports
  ],
  imports: [
    CommonModule,
    AdminRoutingModule
  ]
})
export class AdminModule { }
