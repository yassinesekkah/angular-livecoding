import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Catalogue } from './pages/catalogue/catalogue';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Catalogue],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('liveCoding');
}
