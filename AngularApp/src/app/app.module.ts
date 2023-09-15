import { NgModule, isDevMode } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ServiceWorkerModule } from '@angular/service-worker';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { FriendsComponent } from './friends/friends.component';
import { ErrorPageComponent } from './error-page/error-page.component';
import { SettingsComponent } from './settings/settings.component';
import { FormsModule } from '@angular/forms';
import { managedIdentityProviders, SwaAuthModule } from '@christianacca/angular-swa-auth';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutComponent,
    FriendsComponent,
    ErrorPageComponent,
    SettingsComponent
  ],
  imports: [
    FormsModule,
    BrowserModule,
    SwaAuthModule.forRoot({
      identityProviders: [ managedIdentityProviders.aad ],
      unauthorizedRoute: 'forbidden'
    }),
    HttpClientModule,
    AppRoutingModule,
    ServiceWorkerModule.register('ngsw-worker.js', {
      enabled: !isDevMode(),
      // Register the ServiceWorker as soon as the application is stable
      // or after 30 seconds (whichever comes first).
      registrationStrategy: 'registerWhenStable:30000'
    })
  ],
  providers: [ ],
  bootstrap: [AppComponent]
})
export class AppModule { }
