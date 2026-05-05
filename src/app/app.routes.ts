import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'alunos',
    loadComponent: () =>
      import('./features/alunos/alunos.component').then((m) => m.AlunosComponent),
  },
  {
    path: 'professores',
    loadComponent: () =>
      import('./features/professores/professores.component').then((m) => m.ProfessoresComponent),
  },
  {
    path: 'turmas',
    loadComponent: () =>
      import('./features/turmas/turmas.component').then((m) => m.TurmasComponent),
  },
  {
    path: 'notas',
    loadComponent: () =>
      import('./features/notas/notas.component').then((m) => m.NotasComponent),
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
