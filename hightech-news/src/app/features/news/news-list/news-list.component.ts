import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { NewsService } from '../../../core/services/news.service';
import { News, NewsResponse } from '../../../shared/models';
import { Subject, takeUntil } from 'rxjs';

/**
 * NewsListComponent
 * Displays list of news articles with filtering and search
 * Features:
 * - Display news in grid
 * - Filter by category
 * - Search functionality
 * - Pagination
 * - Loading state
 * - Error handling
 */

@Component({
  selector: 'app-news-list',
  templateUrl: './news-list.component.html',
  styleUrls: ['./news-list.component.css']
})
export class NewsListComponent implements OnInit, OnDestroy {
  // News data
  newsList: News[] = [];

  // Filter & Search
  categories = ['AI', 'Web', 'Cloud', 'Mobile', 'Cybersecurity'];
  selectedCategory: string = '';
  searchQuery: string = '';

  // Pagination
  currentPage: number = 1;
  pageSize: number = 12;
  totalItems: number = 0;

  // State
  isLoading: boolean = false;
  errorMessage: string | null = null;

  // Subscription management
  private destroy$ = new Subject<void>();

  constructor(
    private newsService: NewsService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    // Check for query parameters (search, category)
    this.route.queryParams
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        this.searchQuery = params['search'] || '';
        this.selectedCategory = params['category'] || '';
        this.currentPage = 1;
        this.loadNews();
      });

    this.subscribeToLoadingState();
    this.subscribeToErrorState();
    this.loadNews();
  }

  /**
   * Load news based on filters
   */
  loadNews(): void {
    this.newsService.getNews(
      this.selectedCategory || undefined,
      this.searchQuery || undefined,
      this.currentPage,
      this.pageSize
    )
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response: NewsResponse) => {
          this.newsList = response.data;
          this.totalItems = response.total;
        },
        error: (error: any) => {
          console.error('Error loading news:', error);
          this.errorMessage = 'Failed to load news';
        }
      });
  }

  /**
   * Filter by category
   * @param category - Category name
   */
  filterByCategory(category: string): void {
    this.selectedCategory = this.selectedCategory === category ? '' : category;
    this.currentPage = 1;
    this.loadNews();
  }

  /**
   * Search news
   */
  search(): void {
    if (this.searchQuery.trim()) {
      this.currentPage = 1;
      this.loadNews();
    }
  }

  /**
   * Clear all filters
   */
  clearFilters(): void {
    this.selectedCategory = '';
    this.searchQuery = '';
    this.currentPage = 1;
    this.loadNews();
  }

  /**
   * Go to next page
   */
  nextPage(): void {
    if (this.currentPage * this.pageSize < this.totalItems) {
      this.currentPage++;
      this.loadNews();
      window.scrollTo(0, 0);
    }
  }

  /**
   * Go to previous page
   */
  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadNews();
      window.scrollTo(0, 0);
    }
  }

  /**
   * Get total pages
   */
  getTotalPages(): number {
    return Math.ceil(this.totalItems / this.pageSize);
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
