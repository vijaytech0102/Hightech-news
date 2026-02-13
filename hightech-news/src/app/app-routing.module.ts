import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { NewsListComponent } from './features/news/news-list/news-list.component';
import { NewsDetailComponent } from './features/news/news-detail/news-detail.component';
import { CategoryComponent } from './features/category/category.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { DashboardComponent } from './features/admin/dashboard/dashboard.component';
import { AdminGuard } from './core/guards/admin.guard';

/**
 * Application Routes
 * 
 * Routes:
 * - '' → Home page with trending news
 * - 'news' → All news with filters and search
 * - 'news/:id' → Individual article detail page
 * - 'auth/login' → Login page
 * - 'auth/register' → User registration page
 * - 'admin/dashboard' → Admin dashboard (protected by AdminGuard)
 * - '**' → Wildcard for 404 (not found)
 */

const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'news',
    component: NewsListComponent
  },
  {
    path: 'news/:id',
    component: NewsDetailComponent
  },
  {
    path: 'category/:name',
    component: CategoryComponent
  },
  {
    path: 'auth/login',
    component: LoginComponent
  },
  {
    path: 'auth/register',
    component: RegisterComponent
  },
  {
    path: 'admin/dashboard',
    component: DashboardComponent,
    canActivate: [AdminGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
