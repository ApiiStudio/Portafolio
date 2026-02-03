import { Routes } from '@angular/router';
import { Home } from './component/home/home';
import { Vicensaca } from './component/portfolio/vicensaca/vicensaca';
import { Prodigious } from './component/portfolio/prodigious/prodigious';
import { Logofolio } from './component/portfolio/logofolio/logofolio';

export const routes: Routes = [
    {path: '', redirectTo: '/home', pathMatch: 'full'},
    {path: 'home', component: Home},
    {path: "personal-brand", component: Vicensaca},
    {path: "prodigious", component: Prodigious},
    {path: "logofolio", component: Logofolio},
    {path: "**", redirectTo: "/home"},
]
