import { Routes } from '@angular/router';

import { swaGuard } from 'lib/swa';

import RedirectComponent from './redirect/redirect';
import Root from './root/root';
import rootRoutes from './root/root.routes';

export const routes: Routes = [
  {
    path: '',
    component: Root,
    children: rootRoutes
  },
  {
    path: 'dev',
    title: 'Redirect to dev',
    component: RedirectComponent,
    data: {
      url: 'https://green-pebble-080b62400-dev.eastasia.5.azurestaticapps.net/',
      requireRoles: 'administrator'
    },
    canActivate: [swaGuard]
  },
  { path: 'forbidden', title: '403 Forbidden', loadComponent: () => import('./error-page/error-page') },
  { path: 'angular', title: 'Angular', loadComponent: () => import('./angular/angular') },
  { path: '**', title: '404 Not found', loadComponent: () => import('./error-page/error-page') },
];
