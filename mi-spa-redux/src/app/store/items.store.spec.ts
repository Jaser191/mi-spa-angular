// Punto 8: Pruebas unitarias con Jasmine para todos los reducers (funciones puras)
import {
  itemsReducer,
  initialState,
  agregarItem,
  borrarItem,
  votarAFavor,
  votarEnContra
} from './items.store';
import {
  trackingReducer,
  initialTrackingState,
  trackearClick
} from './tracking.store';

describe('itemsReducer (función pura)', () => {
  it('debe agregar un elemento sin mutar el estado original', () => {
    const estadoPrevio = { ...initialState, items: [...initialState.items] };
    const nuevoEstado = itemsReducer(
      estadoPrevio,
      agregarItem({ nombre: 'Testing', descripcion: 'Pruebas unitarias con Jasmine' })
    );

    expect(nuevoEstado.items.length).toBe(estadoPrevio.items.length + 1);
    expect(estadoPrevio.items.length).toBe(initialState.items.length);
  });

  it('debe borrar un elemento por id', () => {
    const nuevoEstado = itemsReducer(initialState, borrarItem({ id: 1 }));
    expect(nuevoEstado.items.find(i => i.id === 1)).toBeUndefined();
    expect(initialState.items.find(i => i.id === 1)).toBeDefined();
  });

  it('debe incrementar y decrementar votos correctamente', () => {
    const conVotoMas = itemsReducer(initialState, votarAFavor({ id: 1 }));
    expect(conVotoMas.items[0].votos).toBe(initialState.items[0].votos + 1);

    const conVotoMenos = itemsReducer(initialState, votarEnContra({ id: 1 }));
    expect(conVotoMenos.items[0].votos).toBe(initialState.items[0].votos - 1);
  });
});

describe('trackingReducer (función pura)', () => {
  it('debe incrementar el contador de tracking tag sin mutar el estado original', () => {
    const estado1 = trackingReducer(initialTrackingState, trackearClick({ tag: 'boton_prueba' }));
    expect(estado1.tags['boton_prueba']).toBe(1);
    expect(initialTrackingState.tags['boton_prueba']).toBeUndefined();

    const estado2 = trackingReducer(estado1, trackearClick({ tag: 'boton_prueba' }));
    expect(estado2.tags['boton_prueba']).toBe(2);
    expect(estado1.tags['boton_prueba']).toBe(1);
  });
});
