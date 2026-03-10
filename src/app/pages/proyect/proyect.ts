import { Component } from '@angular/core';
import { Proyectos } from '../../services/proyects';
import { Proyects } from '../../services/proyects';
@Component({
  selector: 'app-proyect',
  imports: [],
  templateUrl: './proyect.html',
  styleUrl: './proyect.css',
})
export class Proyecto {
  proyecto: Proyectos[] = [];
  constructor(private servicioProyectos: Proyects) { 
    this.proyecto = this.servicioProyectos.getProyects(); 
  }
}
