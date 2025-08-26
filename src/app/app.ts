import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecero } from "./cabecero/cabecero";
import { Formulario } from "./formulario/formulario";
import { Ingreso} from "./ingreso/ingreso.model";
import { Egreso } from "./egreso/egreso.model";
import { IngresoService } from './ingreso/ingreso.service';
import { EgresoService } from './egreso/egreso.service';
import { IngresoComponent } from "./ingreso/ingreso";
import { EgresoComponent } from "./egreso/egreso";

@Component({
  selector: 'app-root',
  imports: [Cabecero, Formulario, IngresoComponent, EgresoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  ingresos: Ingreso[]=[];
  egresos: Egreso[]=[];

  constructor(
    private ingresoService: IngresoService,
    private egresosService: EgresoService
  ){
    this.ingresos = this.ingresoService.ingresos;
    this.egresos = this.egresosService.egresos;
  }

  getIngresoTotal(){
    let ingresoTotal: number = 0;
    this.ingresos.forEach(ingreso =>{
      ingresoTotal += ingreso.valor;
    });
    return ingresoTotal;
  }

  getEgresoTotal(){
    let egresoTotal: number = 0;
    this.egresos.forEach(egreso =>{
      egresoTotal += egreso.valor;
    });
    return egresoTotal;
  }

  getPorcentajeTotal(){
    return this.getEgresoTotal()/this.getIngresoTotal();
  }

  getPresupuestoTotal(){
    return this.getIngresoTotal() - this.getEgresoTotal();
  }
}
