import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CitasRoutingModule } from './citas-routing-module';
import { Citas } from './citas';
import { CitaForm } from './cita-form/cita-form';
import { CitaList } from './cita-list/cita-list';


@NgModule({
  declarations: [
    Citas,
    CitaForm,
    CitaList
  ],
  imports: [
    CommonModule,
    CitasRoutingModule
  ]
})
export class CitasModule { }
