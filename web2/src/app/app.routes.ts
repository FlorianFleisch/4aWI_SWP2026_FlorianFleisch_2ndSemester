import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Schools } from './components/schools/schools';
import { Students } from './components/students/students';
import { Classrooms } from './components/classrooms/classrooms';
import { Assign } from './components/assign/assign';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'schools', component: Schools },
  { path: 'students', component: Students },
  { path: 'classrooms', component: Classrooms },
  { path: 'assign', component: Assign },
  { path: '**', redirectTo: 'dashboard' },
];
