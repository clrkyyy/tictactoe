import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Game } from "./component/game/game";

@Component({
  selector: 'app-root',
  imports: [Game],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('cajapracticeSolo2');
}
