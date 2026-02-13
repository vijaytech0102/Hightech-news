package com.hightech.news.repository;

import com.hightech.news.entity.News;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * News Repository
 * Handles database operations for News entity
 */
@Repository
public interface NewsRepository extends JpaRepository<News, Long> {

    /**
     * Find all news by category with pagination
     */
    Page<News> findByCategory(String category, Pageable pageable);

    /**
     * Search news by title, description, or content
     */
    @Query("SELECT n FROM News n WHERE LOWER(n.title) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(n.description) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(n.content) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<News> searchNews(@Param("search") String search, Pageable pageable);

    /**
     * Find trending news (most viewed)
     */
    @Query("SELECT n FROM News n ORDER BY n.views DESC")
    List<News> findTrendingNews(Pageable pageable);

    /**
     * Find all unique categories
     */
    @Query("SELECT DISTINCT n.category FROM News n ORDER BY n.category ASC")
    List<String> findAllCategories();

    /**
     * Count news by category
     */
    long countByCategory(String category);

    /**
     * Check if news exists by ID
     */
    boolean existsById(Long id);
}
