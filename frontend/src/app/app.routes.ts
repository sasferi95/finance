import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent)
  },
  {
    path: 'income',
    loadComponent: () => import('./pages/income/income.component').then(m => m.IncomeComponent)
  },
  {
    path: 'spending',
    loadComponent: () => import('./pages/spending/spending.component').then(m => m.SpendingComponent)
  },
  {
    path: 'pockets',
    loadComponent: () => import('./pages/pockets/pockets.component').then(m => m.PocketsComponent)
  },
  {
    path: 'goals',
    loadComponent: () => import('./pages/goals/goals.component').then(m => m.GoalsComponent)
  }
];
