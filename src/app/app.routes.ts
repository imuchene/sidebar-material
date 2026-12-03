import { Routes } from '@angular/router';
import { App } from './app';
import { Profile } from './components/profile/profile';
import { Info } from './components/info/info';
import { Settings } from './components/settings/settings';
import { PageNotFound } from './components/page-not-found/page-not-found';
import { Home } from './components/home/home';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'profile',
    component: Profile
  },
  {
    path: 'info',
    component: Info
  },
  {
    path: 'settings',
    component: Settings
  },
  {
    path: '**',
    component: PageNotFound
  }
];
