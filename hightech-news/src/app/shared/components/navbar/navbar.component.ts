import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ThemeService } from '../../../core/services/theme.service';
import { AuthenticationService } from '../../../core/services/authentication.service';
import { Observable } from 'rxjs';

/**
 * NavbarComponent
 * Displays top navigation bar with logo and menu links
 * Handles navigation to different pages
 * Includes dark/light theme toggle
 * Includes authentication links (Login, Register, Logout)
 */

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  // Track if mobile menu is open
  isMenuOpen: boolean = false;
  
  // Observable for theme state
  isDarkMode$!: Observable<boolean>;

  // Observable for current user
  currentUser$ = this.authService.currentUser$;
  isLoggedIn$ = this.authService.currentUser$;

  constructor(
    private router: Router,
    private themeService: ThemeService,
    private authService: AuthenticationService
  ) { }

  ngOnInit(): void {
    this.isDarkMode$ = this.themeService.darkMode$;
  }

  /**
   * Toggle mobile menu visibility
   */
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  /**
   * Close menu and navigate to route
   * @param route - Target route path
   */
  navigateTo(route: string): void {
    this.router.navigate([route]);
    this.isMenuOpen = false;
  }

  /**
   * Handle logout
   */
  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
    this.isMenuOpen = false;
  }

  /**
   * Perform search functionality
   * @param query - Search keyword
   */
  search(query: string): void {
    if (query.trim()) {
      this.router.navigate(['/news'], { queryParams: { search: query } });
      this.isMenuOpen = false;
    }
  }

  /**
   * Toggle between light and dark theme
   */
  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}


