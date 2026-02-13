# HighTech News Backend - Spring Boot API

Professional REST API for the HighTech News application built with Spring Boot, Spring Data JPA, and PostgreSQL/H2.

## 📋 Features

✅ Complete REST API for news management
✅ Advanced search and filtering
✅ Pagination and sorting
✅ Category management
✅ View tracking and likes
✅ Error handling with global exception handler
✅ CORS support for Angular frontend
✅ Database initialization with sample data
✅ Comprehensive logging
✅ Type-safe DTOs and entities

## 🏗️ Architecture

```
hightech-news-backend/
├── src/main/java/com/hightech/news/
│   ├── HighTechNewsApplication.java      # Main application entry point
│   ├── config/                           # Configuration classes
│   │   ├── CorsConfig.java              # CORS configuration
│   │   └── DataInitializer.java         # Database initialization
│   ├── controller/                       # REST controllers
│   │   └── NewsController.java          # News endpoints
│   ├── service/                          # Business logic
│   │   └── NewsService.java             # News service layer
│   ├── repository/                       # Data access layer
│   │   ├── NewsRepository.java          # News data access
│   │   └── CategoryRepository.java      # Category data access
│   ├── entity/                           # JPA entities
│   │   ├── News.java                    # News entity
│   │   └── Category.java                # Category entity
│   ├── dto/                              # Data transfer objects
│   │   ├── NewsDTO.java                 # News DTO
│   │   ├── NewsResponseDTO.java         # Paginated response
│   │   └── CategoryDTO.java             # Category DTO
│   └── exception/                        # Exception handling
│       ├── ResourceNotFoundException.java
│       └── GlobalExceptionHandler.java
├── src/main/resources/
│   └── application.properties            # Configuration properties
├── pom.xml                               # Maven configuration
└── README.md                             # This file
```

## 🚀 Getting Started

### Prerequisites
- Java 17 or higher
- Maven 3.8.0 or higher
- Optional: PostgreSQL (for production)

### Installation

1. **Clone or navigate to the backend directory:**
```bash
cd hightech-news-backend
```

2. **Build the project:**
```bash
mvn clean install
```

3. **Run the application:**
```bash
mvn spring-boot:run
```

The API will be available at `http://localhost:8080/api`

### Development Setup (H2 Database)

The default configuration uses H2 in-memory database for development:
- Database Console: `http://localhost:8080/api/h2-console`
- JDBC URL: `jdbc:h2:mem:hightech_news_db`
- Username: `sa`
- Password: (empty)

## 📡 API Endpoints

### News Endpoints

#### Get All News
```http
GET /api/news?page=0&pageSize=12
```

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "title": "News Title",
      "description": "Short description",
      "content": "Full content...",
      "category": "AI",
      "author": "John Doe",
      "publishedDate": "2024-01-28T10:00:00",
      "imageUrl": "https://example.com/image.jpg",
      "views": 1250,
      "likes": 320
    }
  ],
  "total": 50,
  "page": 0,
  "pageSize": 12
}
```

#### Get News by ID
```http
GET /api/news/{id}
```

**Response:** Single NewsDTO object

#### Get News by Category
```http
GET /api/news/category/{category}?page=0&pageSize=12
```

**Parameters:**
- `category`: AI, Web, Cloud, Mobile, Cybersecurity

#### Search News
```http
GET /api/news/search?q={query}&page=0&pageSize=12
```

**Parameters:**
- `q`: Search query (searches in title, description, content)

#### Get Trending News
```http
GET /api/news/trending?limit=5
```

**Response:** Array of NewsDTO objects (most viewed)

#### Get All Categories
```http
GET /api/news/categories
```

**Response:** Array of category names

#### Create News (Admin)
```http
POST /api/news
Content-Type: application/json

{
  "title": "New Article",
  "description": "Short description",
  "content": "Full content...",
  "category": "AI",
  "author": "John Doe",
  "imageUrl": "https://example.com/image.jpg"
}
```

#### Update News (Admin)
```http
PUT /api/news/{id}
Content-Type: application/json

{
  "title": "Updated Title",
  "description": "Updated description",
  ...
}
```

#### Delete News (Admin)
```http
DELETE /api/news/{id}
```

#### Like News
```http
POST /api/news/{id}/like
```

## 🔧 Configuration

### Application Properties

Edit `src/main/resources/application.properties`:

```properties
# Server
server.port=8080
server.servlet.context-path=/api

# Database
spring.datasource.url=jdbc:h2:mem:hightech_news_db
spring.datasource.driverClassName=org.h2.Driver

# JPA
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=false

# CORS
app.cors.allowed-origins=http://localhost:4200,http://localhost:3000
app.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS

# Pagination
app.pagination.default-page-size=12
app.pagination.max-page-size=100
```

### PostgreSQL Configuration (Production)

Replace H2 configuration with PostgreSQL:

```properties
# Database
spring.datasource.url=jdbc:postgresql://localhost:5432/hightech_news
spring.datasource.driverClassName=org.postgresql.Driver
spring.datasource.username=postgres
spring.datasource.password=your_password

# JPA
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.hibernate.ddl-auto=validate
```

## 📦 Dependencies

Key dependencies included:

- **Spring Boot 3.2.0**: Web framework
- **Spring Data JPA**: ORM and data access
- **PostgreSQL/H2**: Database drivers
- **Lombok**: Reduce boilerplate code
- **Validation**: Input validation
- **JUnit 5 & Mockito**: Testing framework

## 🧪 Testing

Run tests with Maven:

```bash
mvn test
```

Test classes are included for:
- Service layer
- Repository layer
- Controller endpoints

## 📚 Entity Models

### News Entity
```java
{
  id: Long,
  title: String,
  description: String,
  content: String (TEXT),
  category: String,
  author: String,
  publishedDate: LocalDateTime,
  imageUrl: String,
  views: Long,
  likes: Long,
  createdAt: LocalDateTime,
  updatedAt: LocalDateTime
}
```

### Category Entity
```java
{
  id: Long,
  name: String (UNIQUE),
  description: String,
  createdAt: LocalDateTime,
  updatedAt: LocalDateTime
}
```

## 🔒 Error Handling

Global exception handler returns consistent error responses:

```json
{
  "timestamp": "2024-01-28T10:00:00",
  "status": 404,
  "error": "Not Found",
  "message": "News not found with ID: 1",
  "path": "uri=/api/news/1"
}
```

Common status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `404`: Not Found
- `500`: Internal Server Error

## 🌐 CORS Configuration

CORS is enabled for Angular frontend on:
- `http://localhost:4200` (ng serve)
- `http://localhost:3000` (alternative)
- `http://localhost:8000` (alternative)

Configure additional origins in `application.properties`.

## 📊 Database Initialization

Sample data is automatically created on startup:
- 5 news articles
- 5 categories
- Pre-populated views and likes

To disable, comment out the `DataInitializer` bean.

## 🚢 Deployment

### Build Production JAR
```bash
mvn clean package -DskipTests
```

### Run JAR
```bash
java -jar target/hightech-news-backend-1.0.0.jar
```

### Docker (Optional)
Create `Dockerfile`:
```dockerfile
FROM openjdk:17-jdk-slim
COPY target/hightech-news-backend-1.0.0.jar app.jar
ENTRYPOINT ["java", "-jar", "app.jar"]
```

Build and run:
```bash
docker build -t hightech-news-backend .
docker run -p 8080:8080 hightech-news-backend
```

## 📝 Best Practices Implemented

✅ Separation of concerns (Controller → Service → Repository)
✅ Proper exception handling with custom exceptions
✅ DTOs for API responses
✅ JPA entities with lifecycle callbacks
✅ Lombok for reducing boilerplate
✅ Comprehensive logging with SLF4J
✅ CORS configuration for frontend integration
✅ Pagination and sorting support
✅ Input validation
✅ Transaction management

## 🔄 Frontend Integration

Update Angular `NewsService` to use backend API:

```typescript
private apiUrl = 'http://localhost:8080/api/news';

getNews(category?, searchQuery?, page = 0, pageSize = 12): Observable<NewsResponse> {
  let url = `${this.apiUrl}?page=${page}&pageSize=${pageSize}`;
  // ... rest of implementation
}
```

## 📞 Support & Documentation

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Data JPA Guide](https://spring.io/projects/spring-data-jpa)
- [REST API Design Best Practices](https://restfulapi.net/)

## 📄 License

This project is created for educational purposes.

---

**Build Status:** ✅ Ready for Development
**Last Updated:** January 28, 2026
