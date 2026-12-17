import { Component, HostBinding } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Item {
  nombre: string;
  descripcion: string;
}

@Component({
  selector: 'app-lista-items',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-items.html',
  styleUrl: './lista-items.css'
})
export class ListaItems {
  @HostBinding('attr.class') cssClass = 'col-12 col-md-8 mx-auto d-block mt-4';

  titulo = 'Mi Lista de Elementos';
  subtitulo = 'Agrega nuevos ítems usando el formulario inferior';

  elementos: Item[] = [
    { nombre: 'Aprender Angular', descripcion: 'Revisar componentes y directivas' },
    { nombre: 'Configurar Bootstrap', descripcion: 'Importar CSS global en styles.css' }
  ];

  agregarElemento(nombre: string, descripcion: string): boolean {
    if (!nombre.trim() || !descripcion.trim()) {
      return false;
    }

    this.elementos.push({
      nombre: nombre.trim(),
      descripcion: descripcion.trim()
    });

    return false;
  }
}