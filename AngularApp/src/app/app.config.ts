import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideServiceWorker } from '@angular/service-worker';

import { TitleStrategy } from '@angular/router';
import TitleStrategyService from './title-strategy-service';

import { UrlHandlingStrategy } from '@angular/router';
import AppUrlHandlingStrategy from './app-url-handling-strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    {
      provide: TitleStrategy,
      useClass: TitleStrategyService,
    },
    {
      provide: UrlHandlingStrategy,
      useClass: AppUrlHandlingStrategy
    },
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
};
