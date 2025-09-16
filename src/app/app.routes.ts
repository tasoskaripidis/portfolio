import { Routes } from '@angular/router';
import { HomeComponent } from './folders/home/home.component';
import { AboutComponent } from './folders/about/about.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
];
