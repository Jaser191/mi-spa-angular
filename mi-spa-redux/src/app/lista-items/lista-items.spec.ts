import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { StoreModule } from '@ngrx/store';

import { AppComponent } from './app.component';
import { ListaItemsComponent } from './lista-items/lista-items.component';
import { FormItemComponent } from './form-item/form-item.component';
import { itemsReducer } from './store/items.store';

// Punto 2: Rutas con un redirect y otro path con component
const routes: Routes = [
  { path: '', redirectTo: 'lista', pathMatch: 'full' },
  { path: 'lista', component: ListaItemsComponent }
];

@NgModule({
  declarations: [
    AppComponent,
    ListaItemsComponent,
    FormItemComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    RouterModule.forRoot(routes),
    StoreModule.forRoot({ itemsState: itemsReducer })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}