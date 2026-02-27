import { Component } from '@angular/core';
import { Clicker } from './components/clicker/clicker';

@Component({
  selector: 'app-root',
  imports: [Clicker],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App { }
