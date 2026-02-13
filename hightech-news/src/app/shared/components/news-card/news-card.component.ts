import { Component, Input } from '@angular/core';
import { News } from '../../models';
import { Router } from '@angular/router';

/**
 * NewsCardComponent
 * Reusable card component for displaying individual news items
 * Features:
 * - Responsive card layout
 * - Image, title, description display
 * - Click to navigate to detail page
 * - View and like count display
 */

@Component({
  selector: 'app-news-card',
  templateUrl: './news-card.component.html',
  styleUrls: ['./news-card.component.css']
})
export class NewsCardComponent {
  @Input() news!: News;

  constructor(private router: Router) { }

  /**
   * Navigate to news detail page
   */
  viewDetails(): void {
    this.router.navigate(['/news', this.news.id]);
  }

  /**
   * Format date to readable format
   * @param date - Date to format
   * @returns Formatted date string
   */
  formatDate(date: Date | string): string {
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}
