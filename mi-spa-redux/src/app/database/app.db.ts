// Punto 9: Base de datos Dexie con al menos una entidad
import { Injectable } from '@angular/core';
import Dexie, { Table } from 'dexie';
import { Item } from '../store/items.store';

@Injectable({
  providedIn: 'root'
})
export class AppDatabase extends Dexie {
  items!: Table<Item, number>;

  constructor() {
    super('MiSpaReduxDB');
    this.version(1).stores({
      items: 'id, nombre, descripcion, votos'
    });
  }
}
