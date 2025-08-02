import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'startframework', pathMatch: 'full' },
  {
    path: 'startframework',
    loadComponent: () =>
      import('./components/startframework/startframework').then(
        (m) => m.Startframework
      ),
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./components/about/about').then((m) => m.About),
  },
  {
    path: 'portfolio',
    loadComponent: () =>
      import('./components/portfolio/portfolio').then((m) => m.Portfolio),
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./components/contact/contact').then((m) => m.Contact),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./components/notfound/notfound').then((m) => m.Notfound),
  },
];
