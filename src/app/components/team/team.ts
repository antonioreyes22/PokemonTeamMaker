import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';

@Component({
  selector: 'app-team',
  imports: [CommonModule],
  templateUrl: './team.html',
  styleUrl: './team.css',
})
export class Team {

  lista: any[][] = [];  // Equipos pokemon | filas = equipos | columnas = casillas

  images: string[] = []; // todos los pokemon
  firered: string[] = [];
  leafgreen: string[] = [];
  ruby: string[] = [];
  sapphire: string[] = [];
  emerald: string[] = [];
  kanto: string[] = [];
  hoenn: string[] = [];
  currentPkmn: string[] = [];

  mostrar: boolean = false;
  mostrarAgregar: boolean[] = [];
  mostrarEliminar: boolean[] = [];
  mostrarDeleteTeam: boolean[] = [];
  casillaActual: any;
  posCasilla: number = 0;
  pkmnGameList: string[] = ["Pokemon Fire Red",
                            "Pokemon Leaf Green",
                            "Pokemon Ruby",
                            "Pokemon Sapphire",
                            "Pokemon Emerald",
                            "Any"];
  openMenu: boolean[] = [];
  videoGameList: string[] = [];

  constructor() {
    this.images = Array.from({ length: 386 }, (_, i) =>
      `pkmn/${i + 1}.png`
    ); 

    this.firered = Array.from({ length: 12 }, (_, i) =>
      `firered/${i + 1}.png`
    ); 

    this.leafgreen = Array.from({ length: 12 }, (_, i) =>
      `leafgreen/${i + 1}.png`
    );
    
    this.ruby = Array.from({ length: 8 }, (_, i) =>
      `ruby/${i + 1}.png`
    ); 

    this.sapphire = Array.from({ length: 8 }, (_, i) =>
      `sapphire/${i + 1}.png`
    ); 

    this.emerald = Array.from({ length: 43 }, (_, i) =>
      `emerald/${i + 1}.png`
    );

    this.kanto = Array.from({ length: 127 }, (_, i) =>
      `kanto/${i + 1}.png`
    ); 

    this.hoenn = Array.from({ length: 188 }, (_, i) =>
      `hoenn/${i + 1}.png`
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
    this.videoGameList.push(this.pkmnGameList[this.pkmnGameList.length-1]);
  }

  deleteTeam(posLista: number){
    this.lista.splice(posLista, 1);
    this.mostrarAgregar.splice(posLista, 1);
    this.mostrarEliminar.splice(posLista, 1);
    this.mostrarDeleteTeam.splice(posLista, 1);
    this.videoGameList.splice(posLista, 1);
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

  clickOpenMenu(posLista: number)
  {
    this.openMenu[posLista] = !this.openMenu[posLista];
  }

  chooseGame(posLista: number, posGame: number)
  {
    this.videoGameList[posLista] = this.pkmnGameList[posGame];
    this.openMenu[posLista] = false;
  }

  get imagesToShow(): string[]
  {
    switch(this.videoGameList[this.posCasilla])
    {
      case "Pokemon Fire Red":
        return this.kanto.concat(this.firered);
        break;

      case "Pokemon Leaf Green":
        return this.kanto.concat(this.leafgreen);

      case "Pokemon Ruby":
        return this.hoenn.concat(this.ruby);

      case "Pokemon Sapphire":
        return this.hoenn.concat(this.sapphire);

      case "Pokemon Emerald":
        return this.hoenn.concat(this.emerald);
    }
      return this.images;
  }
}
