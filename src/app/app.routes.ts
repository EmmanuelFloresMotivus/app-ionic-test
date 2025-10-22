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
  },
  {
    path: 'modal',
    loadComponent: () =>
      import('./feature/components/modal/modal.component').then((c) => c.ModalComponent),
  },
  {
    path: 'buttons-demo',
    loadComponent: () =>
      import('./feature/components/buttons-demo/buttons-demo.component').then((c) => c.ButtonsDemoComponent),
  },
  {
    path: 'modal-demo',
    loadComponent: () =>
      import('./feature/components/modal-demo/modal-demo.component').then((c) => c.ModalDemoComponent),
  },
  {
    path: 'atom-button',
    loadComponent: () =>
      import('./shared/components/atoms/button/button-demo/button-demo.component').then((c) => c.ButtonDemoComponent),
  }

];
