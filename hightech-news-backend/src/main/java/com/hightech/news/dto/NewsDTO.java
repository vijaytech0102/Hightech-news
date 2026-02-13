package com.hightech.news.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

/**
 * News DTO (Data Transfer Object)
 * Used for API responses
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NewsDTO {
    private Long id;
    private String title;
    private String description;
    private String content;
    private String category;
    private String author;
    private LocalDateTime publishedDate;
    private String imageUrl;
    private Long views;
    private Long likes;
}
