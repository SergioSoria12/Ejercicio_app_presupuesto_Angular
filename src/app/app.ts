import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Cabecero } from "./cabecero/cabecero";
import { Formulario } from "./formulario/formulario";
import { Ingreso } from "./ingreso/ingreso";
import { Egreso } from "./egreso/egreso";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Cabecero, Formulario, Ingreso, Egreso],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app-presupuesto');
}
