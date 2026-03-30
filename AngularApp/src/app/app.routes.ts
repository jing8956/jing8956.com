import { Routes } from '@angular/router';
// import RedirectComponent from './redirect/redirect';
import ErrorPage from './error-page/error-page';

export const routes: Routes = [
  { path: '', title: '欢迎访问 jing8956 的网站', loadComponent: () => import('./home/home'), pathMatch: 'full' },
  { path: 'about', title: '关于', loadComponent: () => import('./about/about') },
  { path: 'friends', title: '友链', loadComponent: () => import('./friends/friends') },
  { path: 'settings', title: '设置', loadComponent: () => import('./settings/settings') },
  // {
  //   path: 'admin',
  //   loadChildren: () => import('./admin/admin.routes'),
  //   data: { allowedRoles: 'administrator' },
  //   canLoad: [SwaRoleGuard]
  // },
  // {
  //   path: 'dev',
  //   title: 'Redirect to dev',
  //   component: RedirectComponent,
  //   data: {
  //     url: 'https://witty-wave-0a04af30f-dev.eastus2.2.azurestaticapps.net/',
  //     allowedRoles: 'administrator'
  //   },
  //   canActivate: [SwaRoleGuard]
  // },
  { path: 'forbidden', title: '403 Forbidden', component: ErrorPage },
  { path: '**', title: '404 Not found', component: ErrorPage }
];
