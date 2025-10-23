import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Welcome } from './features/core/welcome/welcome';
import { LoginPatient } from './features/auth/login-patient/login-patient';
import { LoginDoctor } from './features/auth/login-doctor/login-doctor';
import { Register } from './features/auth/register/register';
import { RecoverPassword } from './features/auth/recover-password/recover-password';
import { Contact } from './features/common/contact/contact';
import { About } from './features/common/about/about';

@NgModule({
  declarations: [
    App,
    Welcome,
    LoginPatient,
    LoginDoctor,
    Register,
    RecoverPassword,
    Contact,
    About
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection()
  ],
  bootstrap: [App]
})
export class AppModule { }
