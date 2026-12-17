// Punto 3: Variable de configuración inyectada con un InjectionToken propio
import { InjectionToken } from '@angular/core';

export interface AppConfig {
  apiEndpoint: string;
}

export const APP_CONFIG = new InjectionToken<AppConfig>('app.config');

export const MI_CONFIG: AppConfig = {
  apiEndpoint: 'http://localhost:3000/api/items'
};
