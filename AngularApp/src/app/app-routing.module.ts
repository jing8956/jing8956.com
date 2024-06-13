import { NgModule } from '@angular/core';
import { RouterModule, Routes, TitleStrategy } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { FriendsComponent } from './friends/friends.component';
import { SettingsComponent } from './settings/settings.component';
import { ErrorPageComponent } from './error-page/error-page.component';
import { RedirectComponent } from './redirect/redirect.component';
import { TitleStrategyService } from './title-strategy.service'
import { SwaRoleGuard } from '@christianacca/angular-swa-auth';

const routes: Routes = [
  { path: '', title: '欢迎访问 jing8956 的网站', component: HomeComponent, pathMatch: 'full' },
  { path: 'about', title: '关于', component: AboutComponent },
  { path: 'friends', title: '友链', component: FriendsComponent },
  { path: 'settings', title: '设置', component: SettingsComponent },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
    data: { allowedRoles: 'administrator' },
    canLoad: [SwaRoleGuard]
  },
  {
    path: 'dev',
    title: 'Redirect to dev',
    component: RedirectComponent,
    data: {
      url: 'https://witty-wave-0a04af30f-dev.eastus2.2.azurestaticapps.net/',
      allowedRoles: 'administrator'
    },
    canActivate: [SwaRoleGuard]
  },
  { path: 'forbidden', title: '403 Forbidden', component: ErrorPageComponent },
  { path: '**', title: '404 Not found', component: ErrorPageComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [
    { provide: TitleStrategy, useClass: TitleStrategyService }
  ]
})
export class AppRoutingModule { }
