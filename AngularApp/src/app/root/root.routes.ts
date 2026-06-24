import { Routes } from '@angular/router';
import AdminComponent from './admin/admin';
import swaGuard from '../swa-guard';

const routes: Routes = [
  { path: '', title: '欢迎访问 jing8956 的网站', loadComponent: () => import('./home/home'), pathMatch: 'full' },
  { path: 'about', title: '关于', loadComponent: () => import('./about/about') },
  { path: 'friends', title: '友链', loadComponent: () => import('./friends/friends') },
  { path: 'settings', title: '设置', loadComponent: () => import('./settings/settings') },
  {
    path: 'admin',
    component: AdminComponent,
    loadChildren: () => import('./admin/admin.routes'),
    data: { requireRoles: 'administrator' },
    canActivate: [swaGuard]
  }
];

export default routes;
