import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MedicosRoutingModule } from './medicos-routing-module';
import { Medicos } from './medicos';
import { MedicoList } from './medico-list/medico-list';
import { MedicoForm } from './medico-form/medico-form';


@NgModule({
  declarations: [
    Medicos,
    MedicoList,
    MedicoForm
  ],
  imports: [
    CommonModule,
    MedicosRoutingModule
  ]
})
export class MedicosModule { }
