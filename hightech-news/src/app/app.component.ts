import { Component } from '@angular/core';

/**
 * AppComponent
 * Root component that wraps the entire application
 * Displays navbar, main content (via router), and footer
 */

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'HighTech News - Stay Updated with Latest Tech News';
}
