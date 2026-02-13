import { Component, OnInit, OnDestroy } from '@angular/core';
import { NewsService } from '../../core/services/news.service';
import { News, NewsResponse } from '../../shared/models';
import { Subject, takeUntil } from 'rxjs';

/**
 * HomeComponent
 * Landing page displaying trending and featured news articles
 * Features:
 * - Trending news section
 * - Featured articles grid
 * - Loading state
 * - Error handling
 */

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {
  // News data
  trendingNews: News[] = [];
  featuredNews: News[] = [];

  // State
  isLoading: boolean = false;
  errorMessage: string | null = null;

  // Subscription management
  private destroy$ = new Subject<void>();

  constructor(private newsService: NewsService) { }

  ngOnInit(): void {
    this.loadTrendingNews();
    this.loadFeaturedNews();
    this.subscribeToLoadingState();
    this.subscribeToErrorState();
  }

  /**
   * Load trending news
   */
  private loadTrendingNews(): void {
    this.newsService.getTrendingNews()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (news: any) => {
          this.trendingNews = news.slice(0, 5);
        },
        error: (error: any) => {
          console.error('Error loading trending news:', error);
          this.errorMessage = 'Failed to load trending news';
        }
      });
  }

  /**
   * Load featured news
   */
  private loadFeaturedNews(): void {
    this.newsService.getNews(undefined, undefined, 1, 6)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: NewsResponse) => {
          this.featuredNews = response.data;
        },
        error: (error: any) => {
          console.error('Error loading featured news:', error);
        }
      });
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
