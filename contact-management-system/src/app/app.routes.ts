import { Routes } from '@angular/router';
import { App } from './app';
import { Home } from './components/home/home';
import { AddContact } from './components/add-contact/add-contact';
import { AllContacts } from './components/all-contacts/all-contacts';

export const routes: Routes = [
    {
        path:'', component: Home
    },
    {
        path:'home', component: Home
    },
    {
        path:'add-contact', component: AddContact
    },
    {
        path:'all-contacts', component: AllContacts
    },
    {
        path:'add-contact/:id', component: AddContact
    }

];
