import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Medicos } from './medicos';

const routes: Routes = [{ path: '', component: Medicos }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MedicosRoutingModule { }
