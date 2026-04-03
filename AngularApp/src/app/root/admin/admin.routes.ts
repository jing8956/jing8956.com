import { Routes } from '@angular/router';
import Friends from './friends/friends';

const routes: Routes = [
  {
    path: '',
    redirectTo: 'friends',
    pathMatch: 'full'
  },
  {
    path: 'friends',
    title: 'Friends',
    component: Friends,
    children: [
      {
        path: '',
        loadComponent: () => import('./friends/list/list'),
        pathMatch: 'full'
      },
      {
        path: ':index',
        loadComponent: () => import('./friends/editor/editor'),
        canMatch: [
          (_, segments) => {
            const seg = segments[0].path;
            return /^-?\d+$/.test(seg);
          }
        ]
      }
    ]
  }
];

export default routes;
