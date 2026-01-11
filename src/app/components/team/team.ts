import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';

@Component({
  selector: 'app-team',
  imports: [CommonModule],
  templateUrl: './team.html',
  styleUrl: './team.css',
})
export class Team {

  lista: any[][] = [];
  images: string[] = [];
  mostrar: boolean = false;
  mostrarAgregar: boolean[] = [];
  mostrarEliminar: boolean[] = [];
  mostrarDeleteTeam: boolean[] = [];
  casillaActual: any;
  posCasilla: number = 0;

  
  constructor() {
    this.images = Array.from({ length: 151 }, (_, i) =>
      `pkmn/${i + 1}.png`
    );
  }

  get gridSize(): number {
  return Math.ceil(Math.sqrt(this.images.length));
}

  agregar(posLista: number){
    if(this.lista[posLista].length < 6)
      {
        this.lista[posLista].push({ imagen: null });
        this.mostrarEliminar[posLista] = true

        if(this.lista[posLista].length == 6)
          this.mostrarAgregar[posLista] = false;
      }

    this.mostrarDeleteTeam[posLista] = false;
    this.mostrar = false;    
  }

  eliminar(posLista: number){
    if(this.lista[posLista].length > 0)
      {
        this.lista[posLista].pop();
        this.mostrarAgregar[posLista] = true;
        
        if(this.lista[posLista].length == 0)
          {
            this.mostrarEliminar[posLista] = false;
            this.mostrarDeleteTeam[posLista] = true;
          }         
      }
      
    this.mostrar = false;
  }

  changeMostrar(c: any, i: number){
    this.mostrar = !this.mostrar;
    this.casillaActual = c;
    this.posCasilla = i;
  }

  choosePkmn(url: string) 
  {
    if (this.casillaActual) 
    {
      this.casillaActual.imagen = url;
    }

    this.mostrar = false;
    this.casillaActual = null;
  }

  newTeam(){
    this.lista.push([])
    this.mostrarAgregar.push(true);
    this.mostrarEliminar.push(false);
    this.mostrarDeleteTeam.push(true);
  }

  deleteTeam(posLista: number){
    this.lista.splice(posLista, 1);
    this.mostrarAgregar.splice(posLista, 1);
    this.mostrarEliminar.splice(posLista, 1);
    this.mostrarDeleteTeam.splice(posLista, 1);
  }

  getRandomTeam(posLista: number)
  {
    // Completamos el equipo con 6 casillas
    while(this.lista[posLista].length < 6)
      {
        this.agregar(posLista);
      }

    // Conseguimos los 6 posibles pokemon
    let aux = 1;

    for(let i=0; i<6; i++)
      {
        aux = Math.floor(Math.random() * 151) + 1; // [1 - 151]
        this.lista[posLista][i].imagen =  `pkmn/${aux}.png`;
      }

  }
}
