import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Invoice } from './app/model/Invoice';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
