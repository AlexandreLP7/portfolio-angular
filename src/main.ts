import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // <--- REMPLACÉ ICI

bootstrapApplication(AppComponent, appConfig) // <--- REMPLACÉ ICI
  .catch((err) => console.error(err));