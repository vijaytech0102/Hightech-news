package com.hightech.news.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

/**
 * News Response DTO
 * Wrapper for paginated news response
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class NewsResponseDTO {
    private List<NewsDTO> data;
    private long total;
    private int page;
    private int pageSize;
}
