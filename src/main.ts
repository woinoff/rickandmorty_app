import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
12342343123
bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
  