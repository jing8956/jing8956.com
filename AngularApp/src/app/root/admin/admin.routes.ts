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
    title: 'Friends (Admin)',
    component: Friends
  }
];

export default routes;
