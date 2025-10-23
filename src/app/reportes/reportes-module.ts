import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ReportesRoutingModule } from './reportes-routing-module';
import { Reportes } from './reportes';
import { Estadisticas } from './estadisticas/estadisticas';


@NgModule({
  declarations: [
    Reportes,
    Estadisticas
  ],
  imports: [
    CommonModule,
    ReportesRoutingModule
  ]
})
export class ReportesModule { }
