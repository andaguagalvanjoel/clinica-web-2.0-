import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PacientesRoutingModule } from './pacientes-routing-module';
import { Pacientes } from './pacientes';
import { PacienteList } from './paciente-list/paciente-list';
import { PacienteForm } from './paciente-form/paciente-form';
import { Historial } from './historial/historial';


@NgModule({
  declarations: [
    Pacientes,
    PacienteList,
    PacienteForm,
    Historial
  ],
  imports: [
    CommonModule,
    PacientesRoutingModule
  ]
})
export class PacientesModule { }
