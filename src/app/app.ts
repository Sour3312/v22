import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Employee } from './features/employee/employee';
import { Guest } from './features/guest/guest';

@Component({
  imports: [RouterOutlet, Employee, Guest],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('v22');
}
