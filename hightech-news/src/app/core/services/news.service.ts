import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, BehaviorSubject, throwError } from 'rxjs';
import { catchError, tap, retry, delay } from 'rxjs/operators';
import { News, NewsResponse } from '../../shared/models';
import { environment } from '../../../environments/environment';

/**
 * NewsService
 * Handles all API communication for news data
 * Features:
 * - Fetch news with pagination
 * - Filter by category
 * - Search news
 * - Retry logic for failed requests
 * - Error handling
 */

@Injectable({
  providedIn: 'root'
})
export class NewsService {
  // API Base URL - Backend API endpoint from environment config
  private apiUrl = `${environment.apiUrl}/news`;

  // BehaviorSubject to track loading state
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  // BehaviorSubject to track error state
  private errorSubject = new BehaviorSubject<string | null>(null);
  public error$ = this.errorSubject.asObservable();

  // Cache for news data
  private newsCache: News[] | null = null;

  constructor(private http: HttpClient) { }

  /**
   * Get all news or filter by category/search
   * @param category - Optional category filter
   * @param searchQuery - Optional search query
   * @param page - Page number for pagination (1-based from frontend, converted to 0-based for backend)
   * @param pageSize - Items per page
   * @returns Observable<NewsResponse>
   */
  getNews(
    category?: string,
    searchQuery?: string,
    page: number = 1,
    pageSize: number = 12
  ): Observable<NewsResponse> {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    // Convert 1-based page to 0-based for backend
    const backendPage = page - 1;

    // Build query parameters
    let params = new HttpParams()
      .set('page', backendPage.toString())
      .set('pageSize', pageSize.toString());

    if (category) {
      params = params.set('category', category);
    }
    if (searchQuery) {
      params = params.set('search', searchQuery);
    }

    return this.http.get<NewsResponse>(this.apiUrl, { params }).pipe(
      // Retry failed requests up to 3 times
      retry({
        count: 3,
        delay: (error, retryCount) => {
          console.log(`Retry attempt ${retryCount}:`, error);
          return throwError(() => error);
        }
      }),
      // Filter and process data
      tap(response => {
        this.newsCache = response.data;
        this.loadingSubject.next(false);
      }),
      // Handle errors
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Get single news by ID
   * @param id - News ID
   * @returns Observable<News>
   */
  getNewsById(id: string): Observable<News> {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    return this.http.get<News>(`${this.apiUrl}/${id}`).pipe(
      retry({ count: 2, delay: 1000 }),
      tap(news => this.loadingSubject.next(false)),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Get news by category
   * @param category - Category name
   * @param page - Page number
   * @returns Observable<NewsResponse>
   */
  getNewsByCategory(
    category: string,
    page: number = 1
  ): Observable<NewsResponse> {
    return this.getNews(category, undefined, page);
  }

  /**
   * Search news by query
   * @param query - Search query
   * @param page - Page number
   * @returns Observable<NewsResponse>
   */
  searchNews(query: string, page: number = 1): Observable<NewsResponse> {
    return this.getNews(undefined, query, page);
  }

  /**
   * Get trending news
   * @returns Observable<News[]>
   */
  getTrendingNews(): Observable<News[]> {
    this.loadingSubject.next(true);
    this.errorSubject.next(null);

    return this.http.get<News[]>(`${this.apiUrl}/trending`).pipe(
      retry({ count: 2, delay: 1000 }),
      tap(news => {
        this.loadingSubject.next(false);
      }),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Handle HTTP errors
   * @param error - Error object
   * @returns Observable<never>
   */
  private handleError(error: any): Observable<never> {
    let errorMessage = 'An error occurred while fetching news. Please try again.';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }

    console.error('NewsService Error:', errorMessage);
    this.errorSubject.next(errorMessage);
    this.loadingSubject.next(false);

    return throwError(() => new Error(errorMessage));
  }

  /**
   * Clear error message
   */
  clearError(): void {
    this.errorSubject.next(null);
  }

  /**
   * Get cached news
   * @returns News[]
   */
  getCachedNews(): News[] {
    return this.newsCache || [];
  }

  /**
   * Get all news for admin (without pagination)
   */
  getAllNewsForAdmin(): Observable<News[]> {
    this.loadingSubject.next(true);
    return this.http.get<News[]>(`${this.apiUrl}/admin/all`).pipe(
      tap(data => {
        this.newsCache = data;
        this.loadingSubject.next(false);
      }),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Create new news article
   */
  createNews(news: any): Observable<News> {
    this.loadingSubject.next(true);
    return this.http.post<News>(`${this.apiUrl}/admin/create`, news).pipe(
      tap(() => {
        this.loadingSubject.next(false);
        this.newsCache = null; // Invalidate cache
      }),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Update news article
   */
  updateNews(id: number, news: any): Observable<News> {
    this.loadingSubject.next(true);
    return this.http.put<News>(`${this.apiUrl}/admin/${id}`, news).pipe(
      tap(() => {
        this.loadingSubject.next(false);
        this.newsCache = null; // Invalidate cache
      }),
      catchError(error => this.handleError(error))
    );
  }

  /**
   * Delete news article
   */
  deleteNews(id: number): Observable<void> {
    this.loadingSubject.next(true);
    return this.http.delete<void>(`${this.apiUrl}/admin/${id}`).pipe(
      tap(() => {
        this.loadingSubject.next(false);
        this.newsCache = null; // Invalidate cache
      }),
      catchError(error => this.handleError(error))
    );
  }}