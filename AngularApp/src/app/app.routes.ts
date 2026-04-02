import { Routes } from '@angular/router';

import swaGuard from './swa-guard';
import RedirectComponent from './redirect/redirect';
import ErrorPage from './error-page/error-page';
import Root from './root/root';

export const routes: Routes = [
  {
    path: '',
    component: Root,
    loadChildren: () => import('./root/root.routes') 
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
  { path: 'forbidden', title: '403 Forbidden', component: ErrorPage },
  { path: '**', title: '404 Not found', component: ErrorPage }
];
