import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'input-password',
    pathMatch: 'full',
  },
  {
    path: 'paragraph',
    loadComponent: () =>
      import('./feature/components/paragraph/paragraph.component').then((c) => c.ParagraphComponent),
  },
  {
    path: 'input-password',
    loadComponent: () =>
      import('./feature/components/input-password/input-password.component').then((c) => c.InputPasswordComponent),
  }

];
