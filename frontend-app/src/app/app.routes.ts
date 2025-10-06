import { Routes } from '@angular/router';
import { StatsComponent } from './features/stats/stats.component';
import { NotFoundComponent } from './features/not-found/not-found.component';

export const routes: Routes = [
  { path: '', component: StatsComponent },
  { path: '404', component: NotFoundComponent, title: 'Page Not Found' },
  { path: '**', redirectTo: '404' },
];
