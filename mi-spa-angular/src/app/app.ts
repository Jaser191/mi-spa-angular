import { Component } from '@angular/core';
import { ListaItems } from './lista-items/lista-items';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListaItems],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}