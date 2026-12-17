// Puntos 7, 8 y 10: Servicio Angular HTTP que notifica a Redux y guarda en Dexie
import { Inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Store } from '@ngrx/store';
import { Observable, tap } from 'rxjs';
import { APP_CONFIG, AppConfig } from '../config/app.config.token';
import { AppDatabase } from '../database/app.db';
import { AppState, Item, agregarItem } from '../store/items.store';
import { LoggerBase } from './logger.service';

@Injectable({
  providedIn: 'root'
})
export class ItemsApiService {
  constructor(
    private http: HttpClient,
    @Inject(APP_CONFIG) private config: AppConfig,
    private store: Store<{ itemsState: AppState }>,
    private db: AppDatabase,
    private logger: LoggerBase
  ) {}

  obtenerItems(): Observable<Item[]> {
    return this.http.get<Item[]>(this.config.apiEndpoint);
  }

  // Punto 7, 8 y 10: POST al API, al recibir respuesta afirmativa despacha Action a Redux y guarda en Dexie
  agregarItemApi(payload: { nombre: string; descripcion: string }): Observable<Item> {
    return this.http.post<Item>(this.config.apiEndpoint, payload).pipe(
      tap(async (nuevoItem) => {
        // Punto 8: Notificar a Redux con un Action
        this.store.dispatch(
          agregarItem({ nombre: nuevoItem.nombre, descripcion: nuevoItem.descripcion })
        );
        // Punto 10: Agregar asíncronamente en Dexie
        await this.db.items.put(nuevoItem);
        this.logger.log(`Item guardado en API, Redux y Dexie: ${nuevoItem.nombre}`);
      })
    );
  }
}
