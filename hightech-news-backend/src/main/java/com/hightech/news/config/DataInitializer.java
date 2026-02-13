package com.hightech.news.config;

import com.hightech.news.entity.Category;
import com.hightech.news.entity.News;
import com.hightech.news.repository.CategoryRepository;
import com.hightech.news.repository.NewsRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;

/**
 * Database Initialization Configuration
 * Seeds sample data on application startup
 */
@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final NewsRepository newsRepository;
    private final CategoryRepository categoryRepository;

    @Bean
    CommandLineRunner initDatabase() {
        return args -> {
            // Create categories only if they don't exist
            if (categoryRepository.count() == 0) {
                Category aiCategory = Category.builder()
                        .name("AI")
                        .description("Artificial Intelligence and Machine Learning")
                        .build();
                
                Category webCategory = Category.builder()
                        .name("Web")
                        .description("Web Development and Technologies")
                        .build();
                
                Category cloudCategory = Category.builder()
                        .name("Cloud")
                        .description("Cloud Computing and Infrastructure")
                        .build();
                
                Category mobileCategory = Category.builder()
                        .name("Mobile")
                        .description("Mobile Development and Apps")
                        .build();
                
                Category cybersecurityCategory = Category.builder()
                        .name("Cybersecurity")
                        .description("Security and Privacy")
                        .build();

                categoryRepository.save(aiCategory);
                categoryRepository.save(webCategory);
                categoryRepository.save(cloudCategory);
                categoryRepository.save(mobileCategory);
                categoryRepository.save(cybersecurityCategory);

                System.out.println("✅ Categories initialized");
            }

            // Create sample news only if none exist
            if (newsRepository.count() == 0) {
                News news1 = News.builder()
                        .title("GPT-5 Released: The Future of AI")
                        .description("OpenAI announces GPT-5 with unprecedented capabilities in reasoning and code generation")
                        .content("OpenAI has unveiled GPT-5, their latest language model that sets new benchmarks in artificial intelligence. The model demonstrates significant improvements in reasoning, coding, and multimodal understanding...")
                        .category("AI")
                        .author("John Tech")
                        .publishedDate(LocalDateTime.now().minusDays(2))
                        .imageUrl("https://images.unsplash.com/photo-1677442d019cecf8d8ec9f37a383cd802f4a4158e8b0afc77bd1e5c2a3e3e3e3e?w=800&h=400&fit=crop")
                        .views(1250L)
                        .likes(320L)
                        .build();

                News news2 = News.builder()
                        .title("React 19 Features: Enhanced Developer Experience")
                        .description("The latest React version brings server components and automatic optimization")
                        .content("React 19 introduces server-side components, improving performance and developer experience. This update streamlines the development process with built-in optimization...")
                        .category("Web")
                        .author("Sarah Developer")
                        .publishedDate(LocalDateTime.now().minusDays(3))
                        .imageUrl("https://images.unsplash.com/photo-1633356122544-f134324ef6db?w=800&h=400&fit=crop")
                        .views(890L)
                        .likes(210L)
                        .build();

                News news3 = News.builder()
                        .title("Cloud Computing Trends 2024")
                        .description("Multi-cloud strategies and edge computing dominates enterprise infrastructure")
                        .content("Organizations are increasingly adopting multi-cloud and hybrid cloud strategies to avoid vendor lock-in. Edge computing is emerging as a critical component for low-latency applications...")
                        .category("Cloud")
                        .author("Mike Cloud")
                        .publishedDate(LocalDateTime.now().minusDays(1))
                        .imageUrl("https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop")
                        .views(1560L)
                        .likes(420L)
                        .build();

                News news4 = News.builder()
                        .title("Flutter 4.0: Cross-Platform Development Revolution")
                        .description("Google releases Flutter 4.0 with iOS improvements and better performance")
                        .content("Flutter 4.0 brings significant improvements to iOS performance and native interoperability. The framework now supports faster builds and better integration with native features...")
                        .category("Mobile")
                        .author("Emma Mobile")
                        .publishedDate(LocalDateTime.now().minusDays(4))
                        .imageUrl("https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&h=400&fit=crop")
                        .views(720L)
                        .likes(180L)
                        .build();

                News news5 = News.builder()
                        .title("Zero-Trust Security: The Future of Cybersecurity")
                        .description("Organizations adopt zero-trust architecture for enhanced protection")
                        .content("Zero-trust security model assumes that no user or system should be trusted by default. This approach has become essential in protecting against advanced cyber threats...")
                        .category("Cybersecurity")
                        .author("Alex Security")
                        .publishedDate(LocalDateTime.now().minusDays(5))
                        .imageUrl("https://images.unsplash.com/photo-1550439062-7cdcf8b1c663?w=800&h=400&fit=crop")
                        .views(1100L)
                        .likes(350L)
                        .build();

                newsRepository.save(news1);
                newsRepository.save(news2);
                newsRepository.save(news3);
                newsRepository.save(news4);
                newsRepository.save(news5);

                System.out.println("✅ News articles initialized");
            }

            System.out.println("✅ Database initialization complete");
        };
    }
}
