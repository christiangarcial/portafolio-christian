import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AboutMe } from './pages/about-me/about-me';
import { Contact } from './pages/contact/contact';
import { Proyecto } from './pages/proyect/proyect';

export const routes: Routes = [
   {path:'', component: Home},
   {path:'acerca', component:AboutMe},
   {path:'proyecto', component: Proyecto},
   {path: 'contacto', component:Contact},
   {path:'**', redirectTo:''}

];
