import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [{ path: 'auth', loadChildren: () => import('./auth/auth-module').then(m => m.AuthModule) }, { path: 'pacientes', loadChildren: () => import('./pacientes/pacientes-module').then(m => m.PacientesModule) }, { path: 'medicos', loadChildren: () => import('./medicos/medicos-module').then(m => m.MedicosModule) }, { path: 'citas', loadChildren: () => import('./citas/citas-module').then(m => m.CitasModule) }, { path: 'reportes', loadChildren: () => import('./reportes/reportes-module').then(m => m.ReportesModule) }, { path: 'dashboard', loadChildren: () => import('./dashboard/dashboard-module').then(m => m.DashboardModule) }];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
