import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideClientHydration(withEventReplay()), provideFirebaseApp(() => initializeApp({ 
      projectId: "healthy-life-app-d6082", 
      appId: "1:673878757695:web:c7612f2d7cc8d1b5fc838a", 
      storageBucket: "healthy-life-app-d6082.firebasestorage.app", 
      apiKey: "AIzaSyCiqTNVdR3mZZ4jj9NT3tzwZavGJuQPLdQ", 
      authDomain: "healthy-life-app-d6082.firebaseapp.com", 
      messagingSenderId: "673878757695" })), 
      provideAuth(() => getAuth()), provideFirestore(() => getFirestore())
  ]
};
