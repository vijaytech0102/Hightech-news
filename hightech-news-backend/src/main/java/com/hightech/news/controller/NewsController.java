package com.hightech.news.controller;

import com.hightech.news.dto.NewsDTO;
import com.hightech.news.dto.NewsResponseDTO;
import com.hightech.news.service.NewsService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;

/**
 * News Controller
 * REST API endpoints for news operations
 * Base URL: /api/news
 */
@RestController
@RequestMapping("/news")
@RequiredArgsConstructor
@Slf4j
@CrossOrigin(origins = {"http://localhost:4200", "http://localhost:3000", "http://localhost:8000"})
public class NewsController {

    private final NewsService newsService;

    /**
     * GET /news
     * Get all news with pagination and sorting
     * 
     * @param page Page number (default: 0)
     * @param pageSize Items per page (default: 12)
     * @return NewsResponseDTO with paginated results
     */
    @GetMapping
    public ResponseEntity<NewsResponseDTO> getAllNews(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int pageSize) {
        log.info("Getting all news - page: {}, pageSize: {}", page, pageSize);
        NewsResponseDTO response = newsService.getAllNews(page, pageSize);
        return ResponseEntity.ok(response);
    }

    /**
     * GET /news/{id}
     * Get news article by ID
     * Increments view count
     * 
     * @param id News ID
     * @return NewsDTO
     */
    @GetMapping("/{id}")
    public ResponseEntity<NewsDTO> getNewsById(@PathVariable Long id) {
        log.info("Getting news by ID: {}", id);
        NewsDTO news = newsService.getNewsById(id);
        return ResponseEntity.ok(news);
    }

    /**
     * GET /news/category/{category}
     * Get news articles by category
     * 
     * @param category Category name
     * @param page Page number (default: 0)
     * @param pageSize Items per page (default: 12)
     * @return NewsResponseDTO with paginated results
     */
    @GetMapping("/category/{category}")
    public ResponseEntity<NewsResponseDTO> getNewsByCategory(
            @PathVariable String category,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int pageSize) {
        log.info("Getting news by category: {} - page: {}, pageSize: {}", category, page, pageSize);
        NewsResponseDTO response = newsService.getNewsByCategory(category, page, pageSize);
        return ResponseEntity.ok(response);
    }

    /**
     * GET /news/search?q=keyword
     * Search news by keyword
     * Searches in title, description, and content
     * 
     * @param q Search query
     * @param page Page number (default: 0)
     * @param pageSize Items per page (default: 12)
     * @return NewsResponseDTO with search results
     */
    @GetMapping("/search")
    public ResponseEntity<NewsResponseDTO> searchNews(
            @RequestParam String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int pageSize) {
        log.info("Searching news with query: {} - page: {}, pageSize: {}", q, page, pageSize);
        NewsResponseDTO response = newsService.searchNews(q, page, pageSize);
        return ResponseEntity.ok(response);
    }

    /**
     * GET /news/trending
     * Get trending news (most viewed articles)
     * 
     * @param limit Number of articles to return (default: 5, max: 20)
     * @return List of trending NewsDTO
     */
    @GetMapping("/trending")
    public ResponseEntity<List<NewsDTO>> getTrendingNews(
            @RequestParam(defaultValue = "5") int limit) {
        log.info("Getting trending news - limit: {}", limit);
        List<NewsDTO> trendingNews = newsService.getTrendingNews(limit);
        return ResponseEntity.ok(trendingNews);
    }

    /**
     * GET /news/categories
     * Get all available news categories
     * 
     * @return List of category names
     */
    @GetMapping("/categories")
    public ResponseEntity<List<String>> getAllCategories() {
        log.info("Getting all categories");
        List<String> categories = newsService.getAllCategories();
        return ResponseEntity.ok(categories);
    }

    /**
     * POST /news
     * Create new news article
     * 
     * @param newsDTO News data
     * @return Created NewsDTO
     */
    @PostMapping
    public ResponseEntity<NewsDTO> createNews(@Valid @RequestBody NewsDTO newsDTO) {
        log.info("Creating new news article");
        NewsDTO createdNews = newsService.createNews(newsDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdNews);
    }

    /**
     * POST /news/admin/create
     * Create new news article (Admin endpoint)
     * Requires ADMIN role
     * 
     * @param newsDTO News data
     * @return Created NewsDTO
     */
    @PostMapping("/admin/create")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<NewsDTO> createNewsAdmin(@Valid @RequestBody NewsDTO newsDTO) {
        log.info("Admin creating new news article");
        NewsDTO createdNews = newsService.createNews(newsDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(createdNews);
    }

    /**
     * PUT /news/{id}
     * Update existing news article
     * 
     * @param id News ID
     * @param newsDTO Updated news data
     * @return Updated NewsDTO
     */
    @PutMapping("/{id}")
    public ResponseEntity<NewsDTO> updateNews(
            @PathVariable Long id,
            @Valid @RequestBody NewsDTO newsDTO) {
        log.info("Updating news with ID: {}", id);
        NewsDTO updatedNews = newsService.updateNews(id, newsDTO);
        return ResponseEntity.ok(updatedNews);
    }

    /**
     * PUT /news/admin/{id}
     * Update existing news article (Admin endpoint)
     * Requires ADMIN role
     * 
     * @param id News ID
     * @param newsDTO Updated news data
     * @return Updated NewsDTO
     */
    @PutMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<NewsDTO> updateNewsAdmin(
            @PathVariable Long id,
            @Valid @RequestBody NewsDTO newsDTO) {
        log.info("Admin updating news with ID: {}", id);
        NewsDTO updatedNews = newsService.updateNews(id, newsDTO);
        return ResponseEntity.ok(updatedNews);
    }

    /**
     * DELETE /news/{id}
     * Delete news article
     * 
     * @param id News ID
     * @return No content
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNews(@PathVariable Long id) {
        log.info("Deleting news with ID: {}", id);
        newsService.deleteNews(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * DELETE /news/admin/{id}
     * Delete news article (Admin endpoint)
     * Requires ADMIN role
     * 
     * @param id News ID
     * @return No content
     */
    @DeleteMapping("/admin/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteNewsAdmin(@PathVariable Long id) {
        log.info("Admin deleting news with ID: {}", id);
        newsService.deleteNews(id);
        return ResponseEntity.noContent().build();
    }

    /**
     * GET /news/admin/all
     * Get all news articles (Admin endpoint - with no pagination limit)
     * Requires ADMIN role
     * 
     * @return List of all NewsDTO
     */
    @GetMapping("/admin/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<NewsDTO>> getAllNewsAdmin() {
        log.info("Admin getting all news articles");
        List<NewsDTO> allNews = newsService.getAllNewsForAdmin();
        return ResponseEntity.ok(allNews);
    }

    /**
     * POST /news/{id}/like
     * Like a news article
     * 
     * @param id News ID
     * @return No content
     */
    @PostMapping("/{id}/like")
    public ResponseEntity<Void> likeNews(@PathVariable Long id) {
        log.info("Liking news with ID: {}", id);
        newsService.likeNews(id);
        return ResponseEntity.noContent().build();
    }
}
