package com.hightech.news.service;

import com.hightech.news.dto.NewsDTO;
import com.hightech.news.dto.NewsResponseDTO;
import com.hightech.news.entity.News;
import com.hightech.news.exception.ResourceNotFoundException;
import com.hightech.news.repository.NewsRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

/**
 * News Service
 * Business logic for news operations
 */
@Service
@RequiredArgsConstructor
@Slf4j
@Transactional
public class NewsService {

    private final NewsRepository newsRepository;

    private static final int DEFAULT_PAGE_SIZE = 12;
    private static final int MAX_PAGE_SIZE = 100;

    /**
     * Get all news with pagination and sorting
     */
    public NewsResponseDTO getAllNews(int page, int pageSize) {
        pageSize = validatePageSize(pageSize);
        Pageable pageable = PageRequest.of(page, pageSize, Sort.by("publishedDate").descending());
        Page<News> newsPage = newsRepository.findAll(pageable);
        return buildNewsResponse(newsPage, page, pageSize);
    }

    /**
     * Get news by ID
     */
    public NewsDTO getNewsById(Long id) {
        News news = newsRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("News not found with ID: " + id));
        
        // Increment view count
        news.setViews(news.getViews() + 1);
        newsRepository.save(news);
        
        return convertToDTO(news);
    }

    /**
     * Get news by category
     */
    public NewsResponseDTO getNewsByCategory(String category, int page, int pageSize) {
        pageSize = validatePageSize(pageSize);
        Pageable pageable = PageRequest.of(page, pageSize, Sort.by("publishedDate").descending());
        Page<News> newsPage = newsRepository.findByCategory(category, pageable);
        return buildNewsResponse(newsPage, page, pageSize);
    }

    /**
     * Search news by keyword
     */
    public NewsResponseDTO searchNews(String search, int page, int pageSize) {
        if (search == null || search.trim().isEmpty()) {
            throw new IllegalArgumentException("Search query cannot be empty");
        }
        
        pageSize = validatePageSize(pageSize);
        Pageable pageable = PageRequest.of(page, pageSize, Sort.by("publishedDate").descending());
        Page<News> newsPage = newsRepository.searchNews(search.trim(), pageable);
        return buildNewsResponse(newsPage, page, pageSize);
    }

    /**
     * Get trending news (most viewed)
     */
    public List<NewsDTO> getTrendingNews(int limit) {
        Pageable pageable = PageRequest.of(0, Math.min(limit, 20), Sort.by("views").descending());
        List<News> trendingNews = newsRepository.findTrendingNews(pageable);
        return trendingNews.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }

    /**
     * Get all available categories
     */
    public List<String> getAllCategories() {
        return newsRepository.findAllCategories();
    }

    /**
     * Create new news article
     */
    public NewsDTO createNews(NewsDTO newsDTO) {
        News news = News.builder()
                .title(newsDTO.getTitle())
                .description(newsDTO.getDescription())
                .content(newsDTO.getContent())
                .category(newsDTO.getCategory())
                .author(newsDTO.getAuthor())
                .imageUrl(newsDTO.getImageUrl())
                .views(0L)
                .likes(0L)
                .build();
        
        News savedNews = newsRepository.save(news);
        log.info("News created successfully with ID: {}", savedNews.getId());
        return convertToDTO(savedNews);
    }

    /**
     * Update existing news article
     */
    public NewsDTO updateNews(Long id, NewsDTO newsDTO) {
        News news = newsRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("News not found with ID: " + id));
        
        news.setTitle(newsDTO.getTitle());
        news.setDescription(newsDTO.getDescription());
        news.setContent(newsDTO.getContent());
        news.setCategory(newsDTO.getCategory());
        news.setAuthor(newsDTO.getAuthor());
        news.setImageUrl(newsDTO.getImageUrl());
        
        News updatedNews = newsRepository.save(news);
        log.info("News updated successfully with ID: {}", id);
        return convertToDTO(updatedNews);
    }

    /**
     * Delete news article
     */
    public void deleteNews(Long id) {
        if (!newsRepository.existsById(id)) {
            throw new ResourceNotFoundException("News not found with ID: " + id);
        }
        newsRepository.deleteById(id);
        log.info("News deleted successfully with ID: {}", id);
    }

    /**
     * Like news article
     */
    public void likeNews(Long id) {
        News news = newsRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("News not found with ID: " + id));
        news.setLikes(news.getLikes() + 1);
        newsRepository.save(news);
        log.info("News liked with ID: {}", id);
    }

    /**
     * Convert News entity to DTO
     */
    private NewsDTO convertToDTO(News news) {
        return NewsDTO.builder()
                .id(news.getId())
                .title(news.getTitle())
                .description(news.getDescription())
                .content(news.getContent())
                .category(news.getCategory())
                .author(news.getAuthor())
                .publishedDate(news.getPublishedDate())
                .imageUrl(news.getImageUrl())
                .views(news.getViews())
                .likes(news.getLikes())
                .build();
    }

    /**
     * Build news response with pagination info
     */
    private NewsResponseDTO buildNewsResponse(Page<News> page, int pageNumber, int pageSize) {
        List<NewsDTO> newsList = page.getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
        
        return NewsResponseDTO.builder()
                .data(newsList)
                .total(page.getTotalElements())
                .page(pageNumber)
                .pageSize(pageSize)
                .build();
    }

    /**
     * Validate and normalize page size
     */
    private int validatePageSize(int pageSize) {
        if (pageSize <= 0) {
            return DEFAULT_PAGE_SIZE;
        }
        return Math.min(pageSize, MAX_PAGE_SIZE);
    }

    /**
     * Get all news for admin (without pagination)
     */
    public List<NewsDTO> getAllNewsForAdmin() {
        log.info("Getting all news for admin");
        List<News> newsList = newsRepository.findAll();
        return newsList.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
    }}