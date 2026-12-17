import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { App } from './app';
import { ListaItems } from './lista-items/lista-items';
import { FormItem } from './form-item/form-item';
import { itemsReducer } from './store/items.store';

// Punto 2: Rutas con un redirect y otro path con component
const routes: Routes = [
  { path: '', redirectTo: 'lista', pathMatch: 'full' },
  { path: 'lista', component: ListaItems }
];

@NgModule({
  declarations: [
    App,
    ListaItems,
    FormItem
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),
    StoreModule.forRoot({ itemsState: itemsReducer })
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule {}