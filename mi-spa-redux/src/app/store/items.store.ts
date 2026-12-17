import { createAction, createReducer, on, props } from '@ngrx/store';

export interface Item {
  id: number;
  nombre: string;
  descripcion: string;
  votos: number;
}

export interface AppState {
  items: Item[];
}

// Estado inicial
export const initialState: AppState = {
  items: [
    { id: 1, nombre: 'Angular', descripcion: 'Framework SPA en TypeScript', votos: 2 },
    { id: 2, nombre: 'NgRx Redux', descripcion: 'Gestión de estado reactivo', votos: 1 }
  ]
};

// Punto 9: Actions para agregar y borrar
export const agregarItem = createAction(
  '[Items] Agregar',
  props<{ nombre: string; descripcion: string }>()
);

export const borrarItem = createAction(
  '[Items] Borrar',
  props<{ id: number }>()
);

// Punto 10: Actions para voto a favor y voto negativo
export const votarAFavor = createAction(
  '[Items] Votar a favor',
  props<{ id: number }>()
);

export const votarEnContra = createAction(
  '[Items] Votar en contra',
  props<{ id: number }>()
);

// Reducer
export const itemsReducer = createReducer(
  initialState,
  on(agregarItem, (state, { nombre, descripcion }) => ({
    ...state,
    items: [
      ...state.items,
      { id: Date.now(), nombre, descripcion, votos: 0 }
    ]
  })),
  on(borrarItem, (state, { id }) => ({
    ...state,
    items: state.items.filter(item => item.id !== id)
  })),
  on(votarAFavor, (state, { id }) => ({
    ...state,
    items: state.items.map(item =>
      item.id === id ? { ...item, votos: item.votos + 1 } : item
    )
  })),
  on(votarEnContra, (state, { id }) => ({
    ...state,
    items: state.items.map(item =>
      item.id === id ? { ...item, votos: item.votos - 1 } : item
    )
  }))
);