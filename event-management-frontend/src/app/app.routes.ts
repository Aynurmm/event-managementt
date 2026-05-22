import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Register } from './register/register';
import { authGuard } from './guard/auth-guard/auth-guard';
import { notAuthGuard } from './guard/not-auth-guard/not-auth-guard';
import { MainLayout } from './layout/main-layout/main-layout';
import { PublicLayout } from './layout/public-layout/public-layout';
import { EventList } from './pages/event-list/event-list';
import { EventDetail } from './pages/event-detail/event-detail';
import { EventCreate } from './pages/event-create/event-create';
import { MyEvents } from './pages/my-events/my-events';
import { EventEdit } from './pages/event-edit/event-edit';
import { Profile } from './pages/profile/profile';
import { EventSearch } from './pages/event-search/event-search';
import { JoinedEvents } from './pages/joined-events/joined-events';

export const routes: Routes = [
    { path: '', redirectTo: 'events', pathMatch: 'full' },
    { path: 'login', component: Login, canActivate: [notAuthGuard] },
    { path: 'register', component: Register, canActivate: [notAuthGuard] },

    // Standalone pages with their own embedded header (no layout wrapper)
    { path: 'events/create', component: EventCreate, canActivate: [authGuard] },
    { path: 'events/edit/:id', component: EventEdit, canActivate: [authGuard] },

    // Public routes — no auth required
    {
        path: '',
        component: PublicLayout,
        children: [
            { path: 'events', component: EventList },
            { path: 'search', component: EventSearch },
        ]
    },

    // Protected routes with shared navbar + footer
    {
        path: '',
        component: MainLayout,
        canActivate: [authGuard],
        children: [
            { path: 'events/:id', component: EventDetail },
            { path: 'my-events', component: MyEvents },
            { path: 'profile', component: Profile },
            { path: 'joined-events', component: JoinedEvents },
        ]
    },
];
