import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('../pages/home/home').then(m => m.Home)
  },
  {
    path: 'about',
    loadComponent: () => import('../pages/about/about').then(m => m.About)
  },
  {
    path: 'services',
    loadComponent: () => import('../pages/services/services').then(m => m.Services)
  },
  {
    path: 'doctors',
    loadComponent: () => import('../pages/doctors/doctors').then(m => m.Doctors)
  },
  {
    path: 'branches',
    loadComponent: () => import('../pages/branches/branches').then(m => m.Branches)
  },
  {
    path: 'center',
    loadComponent: () => import('../pages/center/center').then(m => m.Center)
  },
  {
    path: 'contact',
    loadComponent: () => import('../pages/contact/contact').then(m => m.Contact)
  },
  { path: '**', redirectTo: 'home' }
];
