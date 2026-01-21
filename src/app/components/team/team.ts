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

  images: string[] = [];  // todos los pokemon
  firered: string[] = []; // Pokemon Ex. de RF
  leafgreen: string[] = []; // Pokemon Ex. de VH
  ruby: string[] = [];  // Pokemon Ex. de Ruby
  sapphire: string[] = [];  // Pokemon Ex. de Zafiro
  emerald: string[] = []; // Pokemon Ex. de Esmeralda
  kanto: string[] = []; // Pokemon de Kanto compartidos
  hoenn: string[] = []; // Pokemon de Hoenn compartidos
  colosseum: string[] = []; // Pokemon de Aura (Pokemon Colosseum)

  mostrar: boolean = false;
  mostrarAgregar: boolean[] = []; // Activar/Desactivar boton de agregar
  mostrarEliminar: boolean[] = [];  // Activar/Desactivar boton de eliminar
  mostrarDeleteTeam: boolean[] = [];  // Activar/Desactivar boton de borrar equipo
  casillaActual: any; // Posicion del pokemon en un equipo / columnas
  posCasilla: number = 0; // Posicion del equipo en lista / filas
  pkmnGameList: string[] = ["Pokemon Fire Red",
                            "Pokemon Leaf Green",
                            "Pokemon Ruby",
                            "Pokemon Sapphire",
                            "Pokemon Emerald",
                            "Pokemon Colosseum",
                            "Any"];
  openMenu: boolean[] = []; // Abrir menú de videojuegos
  videoGameList: string[] = []; // Videojuego de cada equipo
  showUpArrow: boolean[] = [];
  showDownArrow: boolean[] = [];

  constructor() {    
    this.images = this.rellenarLista("pkmn", 386);
    this.kanto = this.rellenarLista("kanto", 127);
    this.hoenn = this.rellenarLista("hoenn", 188);
    this.firered = this.rellenarLista("firered", 12);
    this.leafgreen = this.rellenarLista("leafgreen", 12);
    this.ruby = this.rellenarLista("ruby", 8);
    this.sapphire = this.rellenarLista("sapphire", 8);
    this.emerald = this.rellenarLista("emerald", 43);
    this.colosseum = this.rellenarLista("colosseum", 63);
  }

  rellenarLista(pkmnName:string ,size: number): string[]{

    return Array.from({ length: size }, (_, i) =>
      `${pkmnName}/${i + 1}.png`
    ); 
  }

  get gridSize(): number 
  {
     return Math.ceil(Math.sqrt(this.imagesToShow.length)); 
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
    this.showUpArrow.push(false);
    this.showDownArrow.push(false);

    this.checkArrows(this.lista.length-1);  // Flechas del ultimo elemento
    if(this.lista.length > 1)
      this.checkArrows(this.lista.length-2);  // Flechas del penultimo elemento (porque puede cambiar)
  }

  deleteTeam(posLista: number){
    this.lista.splice(posLista, 1);
    this.mostrarAgregar.splice(posLista, 1);
    this.mostrarEliminar.splice(posLista, 1);
    this.mostrarDeleteTeam.splice(posLista, 1);
    this.videoGameList.splice(posLista, 1);
    this.showUpArrow.splice(posLista, 1);
    this.showDownArrow.splice(posLista, 1);

    this.checkArrows(posLista);  // Flechas del ultimo elemento
    if(this.lista.length > 1)
      this.checkArrows(posLista-1);  // Flechas del penultimo elemento (porque puede cambiar)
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

    let concatString = this.imagesToShow;

    for(let i=0; i<6; i++)
      {
        aux = Math.floor(Math.random() * this.imagesToShow.length);
        this.lista[posLista][i].imagen =  concatString[aux];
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

    while(this.lista[posLista].length > 0)
        this.eliminar(posLista);
  }

  get imagesToShow(): string[]
  {
    switch(this.videoGameList[this.posCasilla])
    {
      case "Pokemon Fire Red":
        return this.kanto.concat(this.firered);
      case "Pokemon Leaf Green":
        return this.kanto.concat(this.leafgreen);
      case "Pokemon Ruby":
        return this.hoenn.concat(this.ruby);
      case "Pokemon Sapphire":
        return this.hoenn.concat(this.sapphire);
      case "Pokemon Emerald":
        return this.hoenn.concat(this.emerald);
        case "Pokemon Colosseum":
          return this.colosseum;
    }
      return this.images;
  }

  checkArrows(posLista: number){

    if(posLista < (this.lista.length-1)) // No es el ultimo equipo
    {
      this.showDownArrow[posLista] = true;
      this.showUpArrow[posLista] = posLista > 0;
    }
    else  // Es el ultimo equipo
      {
        this.showDownArrow[posLista] = false;
        this.showUpArrow[posLista] = this.lista.length > 1; 
      }
  }

  changePosition(posLista: number, direction: string)
  {
    let listaAux = this.lista[posLista];
    let videogameAux = this.videoGameList[posLista];
    let agregarAux = this.mostrarAgregar[posLista];
    let eliminarAux = this.mostrarEliminar[posLista];
    let deleteAux = this.mostrarDeleteTeam[posLista];

    let directionNumber = 0;

    if(direction == "up")
      directionNumber = -1;
    else directionNumber = +1;

    this.lista[posLista] = this.lista[posLista+directionNumber];
    this.lista[posLista+directionNumber] = listaAux;

    this.videoGameList[posLista] = this.videoGameList[posLista+directionNumber];
    this.videoGameList[posLista+directionNumber] = videogameAux;

    this.mostrarAgregar[posLista] = this.mostrarAgregar[posLista+directionNumber];
    this.mostrarAgregar[posLista+directionNumber] = agregarAux;

    this.mostrarEliminar[posLista] = this.mostrarEliminar[posLista+directionNumber];
    this.mostrarEliminar[posLista+directionNumber] = eliminarAux;

    this.mostrarDeleteTeam[posLista] = this.mostrarDeleteTeam[posLista+directionNumber];
    this.mostrarDeleteTeam[posLista+directionNumber] = deleteAux;
  }
}
