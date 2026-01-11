import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Team } from './components/team/team';
import { List } from './components/list/list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Team, List],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('PokemonTeamMaker');
}
