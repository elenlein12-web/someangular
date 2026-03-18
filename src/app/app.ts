import { Component, signal } from '@angular/core';
import { Main } from './main/main';
import { Header } from './header/header';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [Main, Header],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ang-binding');
}
