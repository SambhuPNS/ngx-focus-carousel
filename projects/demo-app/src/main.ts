import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';

// CHANGE 'App' TO 'AppComponent'
import { AppComponent } from './app/app.component';

// CHANGE 'App' TO 'AppComponent' HERE TOO
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
