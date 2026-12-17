import { Component, EventEmitter, Output } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';

// Punto 7: Validación personalizada y parametrizable
export function longitudMinimaValidator(minimo: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = (control.value || '').trim();
    if (valor.length > 0 && valor.length < minimo) {
      return { longitudMinimaPersonalizada: { requerido: minimo, actual: valor.length } };
    }
    return null;
  };
}

@Component({
  selector: 'app-form-item',
  templateUrl: './form-item.component.html'
})
export class FormItemComponent {
  // Punto 1: EventEmitter decorado con @Output
  @Output() onItemAgregado = new EventEmitter<{ nombre: string; descripcion: string }>();

  fg: FormGroup;

  // Punto 4: FormBuilder en el constructor configurando FormGroup con al menos 2 campos
  constructor(private fb: FormBuilder) {
    this.fg = this.fb.group({
      nombre: ['', [Validators.required, longitudMinimaValidator(4)]],
      descripcion: ['', [Validators.required]]
    });
  }

  guardar(): boolean {
    if (this.fg.invalid) {
      this.fg.markAllAsTouched();
      return false;
    }

    this.onItemAgregado.emit({
      nombre: this.fg.value.nombre.trim(),
      descripcion: this.fg.value.descripcion.trim()
    });

    this.fg.reset();
    return false;
  }
}