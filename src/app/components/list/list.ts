import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-list',
  imports: [CommonModule],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {

  images: string[] = [];
  mostrar: boolean = false;

  constructor() {
    this.images = Array.from({ length: 151 }, (_, i) =>
      `pkmn/${i + 1}.png`
    );
  }

  get gridSize(): number {
  return Math.ceil(Math.sqrt(this.images.length));
}

  set setMostrar(mostrar: boolean) {
    this.mostrar = mostrar;
  }

  get getMostrar(): boolean {
    return this.mostrar;
  }
  
}
