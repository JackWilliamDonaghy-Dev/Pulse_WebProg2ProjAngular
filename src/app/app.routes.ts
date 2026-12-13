import { Component } from '@angular/core';
import { Routes, RouterLink } from '@angular/router';
import { Register } from './features/auth/pages/register/register';
import { LoginComponent } from './features/auth/pages/login/login';
import { authGuard } from './core/auth/auth-guard';

@Component({
  imports: [RouterLink],
  template: '<h1>Page not found</h1><a routerLink="/people">Back to people</a>',
})
class NotFound {}

// Match the literal "new" route before treating that path segment as a database ID.
export const routes: Routes = [
  { path: '', redirectTo: 'people', pathMatch: 'full' },
  { path: 'people', canActivate: [authGuard], loadComponent: () => import('./people/people-list').then((m) => m.PeopleList), title: 'People | Pulse' },
  { path: 'people/new', canActivate: [authGuard], loadComponent: () => import('./people/person-form').then((m) => m.PersonForm), title: 'Add person | Pulse' },
  { path: 'people/:id/edit', canActivate: [authGuard], loadComponent: () => import('./people/person-form').then((m) => m.PersonForm), title: 'Edit person | Pulse' },
  { path: 'people/:id/interactions/new', canActivate: [authGuard], loadComponent: () => import('./interactions/interaction-form').then((m) => m.InteractionForm), title: 'Log interaction | Pulse' },
  { path: 'people/:id/interactions/:interactionId/edit', canActivate: [authGuard], loadComponent: () => import('./interactions/interaction-form').then((m) => m.InteractionForm), title: 'Edit interaction | Pulse' },
  { path: 'people/:id', canActivate: [authGuard], loadComponent: () => import('./people/person-detail').then((m) => m.PersonDetail), title: 'Contact | Pulse' },
  { path: 'register', component: Register, title: 'Register | Pulse' },
  { path: 'login', component: LoginComponent, title: 'Login | Pulse' },
  { path: '**', component: NotFound, title: 'Page not found | Pulse' },
];
