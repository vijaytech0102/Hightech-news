import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { NewsService } from '../../../core/services/news.service';
import { News } from '../../../shared/models';
import { Subject, takeUntil } from 'rxjs';

/**
 * NewsDetailComponent
 * Displays detailed view of a single news article
 * Features:
 * - Full article content
 * - Author information
 * - View count and likes
 * - Related articles
 * - Navigation controls
 */

@Component({
  selector: 'app-news-detail',
  templateUrl: './news-detail.component.html',
  styleUrls: ['./news-detail.component.css']
})
export class NewsDetailComponent implements OnInit, OnDestroy {
  // Article data
  article: News | null = null;
  relatedArticles: News[] = [];

  // State
  isLoading: boolean = false;
  errorMessage: string | null = null;
  articleNotFound: boolean = false;

  // Subscription management
  private destroy$ = new Subject<void>();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private newsService: NewsService
  ) { }

  ngOnInit(): void {
    // Get article ID from route params
    this.route.params
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        const id = params['id'];
        if (id) {
          this.loadArticle(id);
          this.loadRelatedArticles();
        }
      });

    this.subscribeToLoadingState();
    this.subscribeToErrorState();
  }

  /**
   * Load article by ID
   * @param id - Article ID
   */
  private loadArticle(id: string): void {
    this.newsService.getNewsById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (article: News) => {
          this.article = article;
          this.articleNotFound = false;
        },
        error: (error: any) => {
          console.error('Error loading article:', error);
          this.articleNotFound = true;
          this.errorMessage = 'Article not found';
        }
      });
  }

  /**
   * Load related articles by category
   */
  private loadRelatedArticles(): void {
    if (!this.article) return;

    this.newsService.getNewsByCategory(this.article.category, 1)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: any) => {
          // Filter out the current article
          this.relatedArticles = response.data
            .filter((a: News) => a.id !== this.article!.id)
            .slice(0, 3);
        },
        error: (error: any) => {
          console.error('Error loading related articles:', error);
        }
      });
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
      month: 'long',
      day: 'numeric'
    });
  }

  /**
   * Navigate back to news list
   */
  goBack(): void {
    this.router.navigate(['/news']);
  }

  /**
   * Subscribe to loading state
   */
  private subscribeToLoadingState(): void {
    this.newsService.loading$
      .pipe(takeUntil(this.destroy$))
      .subscribe((loading: boolean) => this.isLoading = loading);
  }

  /**
   * Subscribe to error state
   */
  private subscribeToErrorState(): void {
    this.newsService.error$
      .pipe(takeUntil(this.destroy$))
      .subscribe((error: string | null) => this.errorMessage = error);
  }

  /**
   * Dismiss error message
   */
  dismissError(): void {
    this.newsService.clearError();
    this.errorMessage = null;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
