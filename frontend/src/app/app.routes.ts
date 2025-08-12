import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { LandingComponent } from "./dashboard/landing/landing.component";
import { AboutMeComponent } from "./dashboard/about-me/about-me.component";
import { EducationComponent } from "./dashboard/education/education.component";
import { ProjectsComponent } from "./dashboard/projects/projects.component";

import { PortfolioComponent } from "./portfolio/portfolio";

export const routes: Routes = [
  { path: "", component: PortfolioComponent },
  { path: "admin/dashboard", component: DashboardComponent },
  { path: "admin/dashboard/landing", component: LandingComponent },
  { path: "admin/dashboard/about-me", component: AboutMeComponent },
  { path: "admin/dashboard/education", component: EducationComponent },
  { path: "admin/dashboard/projects", component: ProjectsComponent },
];
