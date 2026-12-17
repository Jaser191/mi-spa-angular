// Punto 2: Componente protegido por AuthGuard en la ruta /protegido
import { Component } from '@angular/core';

@Component({
  selector: 'app-protegido',
  standalone: false,
  template: `
    <div class="alert alert-success">
      <h4 class="alert-heading">Ruta Protegida</h4>
      <p>Solo puedes ver este componente porque <code>AuthGuard</code> verificó que estás logueado.</p>
      <a routerLink="/lista" class="btn btn-outline-success btn-sm">Volver a la lista</a>
    </div>
  `
})
export class ProtegidoComponent {}
