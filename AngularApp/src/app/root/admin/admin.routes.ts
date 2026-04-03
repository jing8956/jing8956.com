import { Routes, CanMatchFn } from '@angular/router';
import Posts from './posts/posts';
import Friends from './friends/friends';

const isInteger: CanMatchFn = (_, segments) => {
  const seg = segments[0].path;
  return /^-?\d+$/.test(seg);
};

const routes: Routes = [
  {
    path: '',
    redirectTo: 'friends',
    pathMatch: 'full'
  },
  {
    path: "posts",
    title: 'Posts',
    component: Posts,
    children: [
      {
        path: '',
        loadComponent: () => import('./posts/list/list'),
        pathMatch: 'full',
      },
      {
        path: ':index',
        loadComponent: () => import('./posts/edit/edit')
      }
    ]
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
        loadComponent: () => import('./friends/edit/edit'),
        canMatch: [isInteger]
      }
    ]
  }
];

export default routes;
