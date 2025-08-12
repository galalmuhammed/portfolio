import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Home } from '../home/home';
import { AboutComponent } from '../about/about';
import { Education } from '../education/education';
import { Projects } from '../projects/projects';
import { Contact } from '../contact/contact';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [CommonModule, Home, AboutComponent, Education, Projects, Contact],
  template: `
    <app-home></app-home>
    <app-about></app-about>
    <app-education></app-education>
    <app-projects></app-projects>
    <app-contact></app-contact>
  `,
  styles: []
})
export class PortfolioComponent {
}
