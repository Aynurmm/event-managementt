import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { authGuard } from './guard/auth-guard/auth-guard';
import { notAuthGuard } from './guard/not-auth-guard/not-auth-guard';
import { MainLayout } from './layout/main-layout/main-layout';
import { EventList } from './pages/event-list/event-list';
import { EventDetail } from './pages/event-detail/event-detail';
import { EventCreate } from './pages/event-create/event-create';
import { MyEvents } from './pages/my-events/my-events';
import { EventEdit } from './pages/event-edit/event-edit';
import { Profile } from './pages/profile/profile';


export const routes: Routes = [
    {path: 'login', component: Login, canActivate: [notAuthGuard]},
    {path: 'register', component: Register, canActivate: [notAuthGuard]},
    {
      path: '',
      component: MainLayout,
      canActivate: [authGuard],
      children: [
        { path: 'events', component: EventList },
        { path: 'events/create', component: EventCreate },
        { path: 'events/:id', component: EventDetail },
        { path: 'my-events', component: MyEvents },
        { path: 'events/edit/:id', component: EventEdit },
        { path: 'profile', component: Profile },
        { path: '', redirectTo: 'events', pathMatch: 'full' }
      ]
    }
];
