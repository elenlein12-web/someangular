import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-main',
  imports: [FormsModule],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  name = '';
  message = '';

  Show() {
    this.name = prompt('Hello there, what is your name?') || '';
    this.message = `hello, ${this.name}`;
  }
  color = 'rgb(90, 51, 51)'
  size = '20px'
  input = '';
}