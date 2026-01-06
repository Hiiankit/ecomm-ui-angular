import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar';
import { HomeComponent } from './pages/home/home';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, HomeComponent],
  template: `
  <app-navbar></app-navbar>
  <app-home></app-home>
`

})
export class App { }
