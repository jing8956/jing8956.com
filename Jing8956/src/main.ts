import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';
import { ApplicationInsights } from '@microsoft/applicationinsights-web'
import { environment } from './environments/environment'

if (environment.applicationinsightsConnectionString) {

  const appInsights = new ApplicationInsights({
    config: {
      connectionString: environment.applicationinsightsConnectionString
      /* ...Other Configuration Options... */
    }
  });
  appInsights.loadAppInsights();
  appInsights.trackPageView(); // Manually call trackPageView to establish the current user/session/pageview
}

platformBrowserDynamic().bootstrapModule(AppModule).catch(err => console.error(err));
