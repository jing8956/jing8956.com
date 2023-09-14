import { NgModule } from '@angular/core';
import { RouterModule, Routes, TitleStrategy } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { FriendsComponent } from './friends/friends.component';
import { SettingsComponent } from './settings/settings.component';
import { AdminComponent } from './admin/admin.component';
import { NotFoundComponent } from './not-found/not-found.component';
import { TemplatePageTitleStrategyService } from './template-page-title-strategy.service'

const routes: Routes = [
  { path: '', title: '欢迎访问 jing8956 的网站', component: HomeComponent, pathMatch: 'full' },
  { path: 'about', title: '关于', component: AboutComponent },
  { path: 'friends', title: '友链', component: FriendsComponent },
  { path: 'settings', title: '设置', component: SettingsComponent },
  { path: 'admin', title: '后台', component: AdminComponent },
  { path: '**', title: '404 Not found', component: NotFoundComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
  providers: [
    { provide: TitleStrategy, useClass: TemplatePageTitleStrategyService }
  ]
})
export class AppRoutingModule { }
