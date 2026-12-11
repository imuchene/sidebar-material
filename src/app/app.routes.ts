import { Routes } from '@angular/router';
import { Profile } from './components/profile/profile';
import { Info } from './components/info/info';
import { Settings } from './components/settings/settings';
import { PageNotFound } from './components/page-not-found/page-not-found';
import { Home } from './components/home/home';
import { ChatBot } from './components/chat-bot/chat-bot';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'home',
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: 'profile',
    component: Profile,
  },
  {
    path: 'info',
    component: Info,
  },
  {
    path: 'chat_bot',
    component: ChatBot,
  },
  {
    path: 'settings',
    component: Settings,
  },
  {
    path: '**',
    component: PageNotFound,
  },
];
