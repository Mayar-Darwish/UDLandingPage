import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { langGuard } from './guards/lang.guard';
HomeComponent
export const routes: Routes = [
    {
        path: ':lang',
        canMatch: [langGuard],
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            { path: 'home', component: HomeComponent },
           
        ]
    },
    { path: '', redirectTo: 'ar', pathMatch: 'full' },
    { path: '**', redirectTo: 'ar' }
];
