import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Citas } from './citas';

const routes: Routes = [{ path: '', component: Citas }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CitasRoutingModule { }
