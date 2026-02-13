import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Shared Components
import { NavbarComponent } from './shared/components/navbar/navbar.component';
import { FooterComponent } from './shared/components/footer/footer.component';
import { LoaderComponent } from './shared/components/loader/loader.component';
import { NewsCardComponent } from './shared/components/news-card/news-card.component';

// Feature Components
import { HomeComponent } from './features/home/home.component';
import { NewsListComponent } from './features/news/news-list/news-list.component';
import { NewsDetailComponent } from './features/news/news-detail/news-detail.component';
import { CategoryComponent } from './features/category/category.component';

// Services & Interceptors
import { ErrorInterceptor } from './core/interceptors/error.interceptor';
import { JwtInterceptor } from './core/interceptors/jwt.interceptor';
import { NewsService } from './core/services/news.service';
import { ThemeService } from './core/services/theme.service';
import { AuthenticationService } from './core/services/authentication.service';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';
import { DashboardComponent } from './features/admin/dashboard/dashboard.component';
import { ReactiveFormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    AppComponent,
    // Shared Components
    NavbarComponent,
    FooterComponent,
    LoaderComponent,
    NewsCardComponent,
    // Feature Components
    HomeComponent,
    NewsListComponent,
    NewsDetailComponent,
    CategoryComponent,
    LoginComponent,
    RegisterComponent,
    DashboardComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,      // For API calls
    FormsModule,           // For forms & two-way binding
    ReactiveFormsModule    // For reactive forms
  ],
  providers: [
    NewsService,
    ThemeService,
    AuthenticationService,
    // Register HTTP interceptors globally
    {
      provide: HTTP_INTERCEPTORS,
      useClass: JwtInterceptor,
      multi: true
    },
    {
      provide: HTTP_INTERCEPTORS,
      useClass: ErrorInterceptor,
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
