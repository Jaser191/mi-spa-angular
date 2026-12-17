import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState, Item, agregarItem, borrarItem, votarAFavor, votarEnContra } from '../store/items.store';

@Component({
  selector: 'app-lista-items',
  templateUrl: './lista-items.component.html'
})
export class ListaItemsComponent {
  items$: Observable<Item[]>;

  constructor(private store: Store<{ itemsState: AppState }>) {
    this.items$ = this.store.select(state => state.itemsState.items);
  }

  // Recibe el evento emitido por el hijo (@Output)
  agregar(evento: { nombre: string; descripcion: string }): void {
    this.store.dispatch(agregarItem(evento));
  }

  borrar(id: number): void {
    this.store.dispatch(borrarItem({ id }));
  }

  votoPositivo(id: number): void {
    this.store.dispatch(votarAFavor({ id }));
  }

  votoNegativo(id: number): void {
    this.store.dispatch(votarEnContra({ id }));
  }
}