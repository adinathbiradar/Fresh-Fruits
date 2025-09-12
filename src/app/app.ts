import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { routes } from './app.routes'; // create this file for routing
import { NavbarComponent } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true, // important for standalone setup
  imports: [RouterModule,NavbarComponent,Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css'], // fixed property name
})
export class App {
  protected readonly title = signal('frontend');
}
