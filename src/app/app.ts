import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Startframework } from './components/startframework/startframework';
import { Navbar } from './components/navbar/navbar';
import { About } from './components/about/about';
import { Portfolio } from './components/portfolio/portfolio';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  protected readonly title = signal('startframework');
}
