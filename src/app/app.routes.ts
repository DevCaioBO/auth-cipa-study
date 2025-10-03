import { Routes } from '@angular/router';
import { RegisterPageComponent } from './pages/register-page/register-page.component';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
export const routes: Routes = [
    {
        path: '', component: RegisterPageComponent
    },
    {
        path: 'login', component: LoginPageComponent
    },
    {
        path: 'home', component: HomePageComponent
    },
];
