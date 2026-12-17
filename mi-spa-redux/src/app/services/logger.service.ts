// Punto 5: Clases compatibles para inyección con useExisting (ClaseY hereda de ClaseX)
import { Injectable } from '@angular/core';

export class LoggerBase {
  log(mensaje: string): void {
    console.log('[BASE]:', mensaje);
  }
}

@Injectable({
  providedIn: 'root'
})
export class LoggerDetalladoService extends LoggerBase {
  override log(mensaje: string): void {
    console.log(`[API/REDUX ${new Date().toISOString()}]:`, mensaje);
  }
}
