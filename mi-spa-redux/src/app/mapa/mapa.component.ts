// Puntos 2 y 3: Mapa con marker + popover al hacer click y animación cuando cambia una propiedad
import { Component } from '@angular/core';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { TrackingState } from '../store/tracking.store';

@Component({
  selector: 'app-mapa',
  standalone: false,
  templateUrl: './mapa.component.html',
  animations: [
    trigger('panelAnim', [
      state('cerrado', style({ opacity: 0.4, transform: 'scale(0.95)' })),
      state('abierto', style({ opacity: 1, transform: 'scale(1)' })),
      transition('cerrado <=> abierto', animate('300ms ease-in-out'))
    ])
  ]
})
export class MapaComponent {
  mostrarPopover = false;
  estadoAnimacion: 'abierto' | 'cerrado' = 'cerrado';
  lngLat: [number, number] = [-87.2068, 14.0723]; // Tegucigalpa
  tags$: Observable<{ [tag: string]: number }>;

  constructor(private store: Store<{ trackingState: TrackingState }>) {
    this.tags$ = this.store.select(state => state.trackingState.tags);
  }

  toggleMarkerPopover(): void {
    this.mostrarPopover = !this.mostrarPopover;
    this.estadoAnimacion = this.mostrarPopover ? 'abierto' : 'cerrado';
  }

  obtenerClaves(obj: { [tag: string]: number } | null): string[] {
    return obj ? Object.keys(obj) : [];
  }
}
