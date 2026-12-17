// Punto 1 y 4: Servicio de autenticación para el Guard + interfaz/clase para useClass
import { Injectable } from '@angular/core';

export abstract class AuthServiceBase {
  abstract isLoggedIn(): boolean;
  abstract login(): void;
  abstract logout(): void;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService extends AuthServiceBase {
  private autenticado = true; // Cambia a false para probar el bloqueo del Guard

  isLoggedIn(): boolean {
    return this.autenticado;
  }

  login(): void {
    this.autenticado = true;
  }

  logout(): void {
    this.autenticado = false;
  }
}
