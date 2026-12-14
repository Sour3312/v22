import { Routes } from '@angular/router';
import { Guest } from './features/guest/guest';
import { Employee } from './features/employee/employee';

export const routes: Routes = [
  {
    path: 'emp',
    component: Employee
  },
  {
    path: 'guest',
    component: Guest
  }
];
