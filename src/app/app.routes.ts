import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { FormsDataComponent } from './pages/forms-data/forms-data.component';
import { ViewDataComponent } from './pages/view-data/view-data.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'forms',
        component: FormsDataComponent
    },
    {
        path: 'view-data',
        component: ViewDataComponent
    }
];
