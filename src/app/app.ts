import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar';
import { HomeComponent } from './pages/home/home';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, HomeComponent],
  templateUrl: './app.html'

})
export class App { }
