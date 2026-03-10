import { Injectable } from '@angular/core';

export interface Proyectos{
  id: number;
  nombreProyecto: string;
  herramientaUsada: string;
  imagen: string;
}

@Injectable({
  providedIn: 'root',
})
export class Proyects {
  private proyectos: Proyectos[]=[
    {
      id: 1,
      nombreProyecto: 'Apk juego',
      herramientaUsada: 'Kotlin',
      imagen:'img/proyecto01.jpg'
    },
    {
      id: 2,
      nombreProyecto: 'Apk juego',
      herramientaUsada: 'Kotlin',
      imagen:'img/proyecto01.jpg'
    },
    {
      id: 3,
      nombreProyecto: 'Apk juego',
      herramientaUsada: 'Kotlin',
      imagen:'img/proyecto01.jpg'
    },
    {
      id: 4,
      nombreProyecto: 'Apk juego',
      herramientaUsada: 'Kotlin',
      imagen:'img/proyecto01.jpg'
    },
    {
      id: 5,
      nombreProyecto: 'Apk juego',
      herramientaUsada: 'Kotlin',
      imagen:'img/proyecto01.jpg'
    },
    {
      id: 6,
      nombreProyecto: 'Apk juego',
      herramientaUsada: 'Kotlin',
      imagen:'img/proyecto01.jpg'
    }
  ]
  getProyects():Proyectos[]{
    return this.proyectos;
  }
}
