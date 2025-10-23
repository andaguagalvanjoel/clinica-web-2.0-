import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Pacientes } from './pacientes';

const routes: Routes = [{ path: '', component: Pacientes }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PacientesRoutingModule { }
