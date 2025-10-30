import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Items } from './componentes/items/items';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ Items],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('master3');
}
 