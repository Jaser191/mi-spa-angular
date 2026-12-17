import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { App } from './app';
import { ListaItems } from './lista-items/lista-items';
import { FormItem } from './form-item/form-item';
import { ProtegidoComponent } from './protegido/protegido.component';
import { itemsReducer } from './store/items.store';

import { APP_CONFIG, MI_CONFIG } from './config/app.config.token';
import { AuthService, AuthServiceBase } from './services/auth.service';
import { LoggerBase, LoggerDetalladoService } from './services/logger.service';
import { AuthGuard } from './guards/auth.guard';

// Punto 2: Ruta /protegido protegida por AuthGuard
const routes: Routes = [
  { path: '', redirectTo: 'lista', pathMatch: 'full' },
  { path: 'lista', component: ListaItems },
  { path: 'protegido', component: ProtegidoComponent, canActivate: [AuthGuard] }
];

@NgModule({
  declarations: [
    App,
    ListaItems,
    FormItem,
    ProtegidoComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    HttpClientModule,
    RouterModule.forRoot(routes),
    StoreModule.forRoot({ itemsState: itemsReducer })
  ],
  providers: [
    // Punto 3: InjectionToken propio
    { provide: APP_CONFIG, useValue: MI_CONFIG },
    // Punto 4: useClass vinculando clase abstracta/interfaz a implementación concreta
    { provide: AuthServiceBase, useClass: AuthService },
    // Punto 5: useExisting vinculando LoggerBase con LoggerDetalladoService
    LoggerDetalladoService,
    { provide: LoggerBase, useExisting: LoggerDetalladoService },
    AuthGuard
  ],
  bootstrap: [App]
})
export class AppModule {}
