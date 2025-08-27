import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { config } from './app/app.config.server';
import { appConfig } from './app/app.config';

const bootstrap = () => bootstrapApplication(AppComponent, config);

export default () => import('@angular/platform-browser').then(m =>
    m.bootstrapApplication(AppComponent, appConfig)
  );
