# HighTech News Backend - Quick Start Guide

## Prerequisites
- Java 17+ (Check: `java -version`)
- Maven 3.8.0+ (Check: `mvn -version`)

## 🚀 Quick Start (2 minutes)

### 1. Navigate to Backend Directory
```bash
cd hightech-news-backend
```

### 2. Build the Project
```bash
mvn clean install
```

### 3. Run the Application
```bash
mvn spring-boot:run
```

You should see:
```
✅ Database initialized with sample data
Started HighTechNewsApplication in X.XXX seconds
```

### 4. API is Ready!
```
Base URL: http://localhost:8080/api
Swagger UI: http://localhost:8080/api/swagger-ui.html (if added)
H2 Console: http://localhost:8080/api/h2-console
```

## 📡 Test API Endpoints

### Test with curl

**Get all news:**
```bash
curl http://localhost:8080/api/news?page=0&pageSize=12
```

**Get trending news:**
```bash
curl http://localhost:8080/api/news/trending?limit=5
```

**Search news:**
```bash
curl "http://localhost:8080/api/news/search?q=AI&page=0&pageSize=12"
```

**Get news by category:**
```bash
curl http://localhost:8080/api/news/category/AI?page=0&pageSize=12
```

**Get single news:**
```bash
curl http://localhost:8080/api/news/1
```

### Test with Postman

1. Open Postman
2. Import collection from `postman_collection.json` (will be created)
3. Test endpoints with UI

### Test in Angular Frontend

Update `src/app/core/services/news.service.ts`:

```typescript
// Change from:
private apiUrl = '/assets/data/news.json';

// To:
private apiUrl = 'http://localhost:8080/api/news';
```

## 📊 Available Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/news` | Get all news (paginated) |
| GET | `/news/{id}` | Get single news |
| GET | `/news/category/{category}` | Get by category |
| GET | `/news/search?q=...` | Search news |
| GET | `/news/trending` | Get trending (most viewed) |
| GET | `/news/categories` | Get all categories |
| POST | `/news` | Create news (admin) |
| PUT | `/news/{id}` | Update news (admin) |
| DELETE | `/news/{id}` | Delete news (admin) |
| POST | `/news/{id}/like` | Like news |

## 📁 Project Structure

```
src/main/java/com/hightech/news/
├── config/          # Configuration & CORS
├── controller/      # REST endpoints
├── service/         # Business logic
├── repository/      # Data access
├── entity/          # Database models
├── dto/             # Response objects
└── exception/       # Error handling
```

## 🗄️ Database

### Default (Development): H2 In-Memory
- Auto-creates tables
- Loads sample data on startup
- Access at: `http://localhost:8080/api/h2-console`

### Switch to PostgreSQL (Production)

1. **Install PostgreSQL** (if not installed)

2. **Create database:**
```sql
CREATE DATABASE hightech_news;
```

3. **Update `application.properties`:**
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/hightech_news
spring.datasource.username=postgres
spring.datasource.password=your_password
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.hibernate.ddl-auto=validate
```

4. **Add Maven dependency in `pom.xml`:**
```xml
<dependency>
    <groupId>org.postgresql</groupId>
    <artifactId>postgresql</artifactId>
    <version>42.6.1</version>
</dependency>
```

5. **Restart application:**
```bash
mvn spring-boot:run
```

## 🔧 Common Issues & Solutions

### Issue: "Maven not found"
**Solution:** Add Maven to PATH or use full path: `/path/to/maven/bin/mvn`

### Issue: "Port 8080 already in use"
**Solution:** Change port in `application.properties`:
```properties
server.port=8081
```

### Issue: "Java 17 not found"
**Solution:** Update JAVA_HOME or install Java 17:
```bash
java -version  # Check current version
# Download from oracle.com or adoptopenjdk.com
```

### Issue: "H2 console not accessible"
**Solution:** Verify in `application.properties`:
```properties
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console
```

## 🌐 Frontend Integration

### Update Angular API URL

1. Open `frontend/src/app/core/services/news.service.ts`
2. Change line with `apiUrl`:
```typescript
// OLD:
private apiUrl = '/assets/data/news.json';

// NEW:
private apiUrl = 'http://localhost:8080/api/news';
```

3. Update `HomeComponent`, `NewsListComponent` if needed

4. Run Angular frontend:
```bash
cd ../hightech-news
ng serve
```

## ✅ Verification Checklist

- [ ] Java 17+ installed
- [ ] Maven installed  
- [ ] Backend running on port 8080
- [ ] Can access http://localhost:8080/api/news
- [ ] Sample data loaded
- [ ] H2 console accessible (development)
- [ ] CORS enabled for localhost:4200
- [ ] Angular frontend updated with API URL

## 📝 Development Tips

### Enable SQL Logging
In `application.properties`:
```properties
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true
```

### Increase Log Level
```properties
logging.level.com.hightech=DEBUG
```

### Add More Sample Data
Edit `DataInitializer.java` and add more News objects

### Custom Query Examples
```java
// In NewsRepository.java
@Query("SELECT n FROM News n WHERE n.views > :minViews")
List<News> findPopularNews(@Param("minViews") Long minViews);
```

## 🚀 Next Steps

1. ✅ Backend running
2. ✅ Test API endpoints
3. ✅ Connect Angular frontend
4. ✅ Test full-stack integration
5. ⬜ Add authentication (JWT)
6. ⬜ Add admin panel
7. ⬜ Deploy to cloud

## 📚 Resources

- [Spring Boot Guide](https://spring.io/guides/gs/spring-boot/)
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa)
- [REST API Best Practices](https://restfulapi.net/)
- [Maven Documentation](https://maven.apache.org/)

## 💬 Questions?

Check the main README.md for more details:
```bash
cat README.md
```

---

**Ready to code!** 🎉
