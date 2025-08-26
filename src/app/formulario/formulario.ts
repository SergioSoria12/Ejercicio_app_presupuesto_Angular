import { Component } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IngresoService } from '../ingreso/ingreso.service';
import { EgresoService } from '../egreso/egreso.service';
import { Ingreso } from '../ingreso/ingreso.model';
import { Egreso } from '../egreso/egreso.model';

@Component({
  selector: 'app-formulario',
  imports: [NgClass, CommonModule, FormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class Formulario {
  tipo: string = "ingresoOperacion";
  // Definimos los input del form
  descripcionInput:string | null = null;
  valorInput:number | null = null;

  constructor(private ingresoServicio: IngresoService, private egresoServicio: EgresoService){}

  tipoOperacion(evento: Event){
    const elementoSelect = evento.target as HTMLSelectElement;
    this.tipo = elementoSelect.value;
  }

  agregarValor(){
    if(this.descripcionInput != null && this.valorInput != null){
      if(this.tipo === 'ingresoOperacion'){
        this.ingresoServicio.ingresos.push(
          new Ingreso(this.descripcionInput, this.valorInput)
        );
      }
      else{
        this.egresoServicio.egresos.push(
          new Egreso(this.descripcionInput, this.valorInput)
        );
      }
    }
    else{
      console.log('Introduce calores en descripcion y valor validos.');
    }

    //Limpiar formulario
    this.descripcionInput = null;
    this.valorInput = null;
  }
}
