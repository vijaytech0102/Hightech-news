# HighTech News - Full Stack Setup Guide

## Prerequisites
- Java 17 or higher
- Maven 3.6+
- Node.js 18+ and npm 9+
- MySQL 8.0+
- Angular CLI 17+

---

## Database Setup (MySQL)

### Step 1: Install MySQL
**Windows:**
```bash
# Using Chocolatey
choco install mysql

# Or download from: https://dev.mysql.com/downloads/mysql/
```

**macOS:**
```bash
brew install mysql
```

**Linux (Ubuntu/Debian):**
```bash
sudo apt-get install mysql-server
```

### Step 2: Start MySQL Service

**Windows:**
```bash
# If using Windows Service
net start MySQL80

# Or using command line
"C:\Program Files\MySQL\MySQL Server 8.0\bin\mysqld.exe"
```

**macOS/Linux:**
```bash
mysql.server start
# or
sudo systemctl start mysql
```

### Step 3: Create Database and User

```bash
# Connect to MySQL
mysql -u root -p

# Inside MySQL CLI, execute:
CREATE DATABASE hightech_news_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Create user (optional, for security)
CREATE USER 'hightech'@'localhost' IDENTIFIED BY 'password123';
GRANT ALL PRIVILEGES ON hightech_news_db.* TO 'hightech'@'localhost';
FLUSH PRIVILEGES;

# Exit MySQL
EXIT;
```

### Step 4: Load Initial Data

**Option A: Using SQL File**
```bash
mysql -u root -p hightech_news_db < init-database.sql
```

**Option B: Manual Import**
1. Open MySQL Workbench or PhpMyAdmin
2. Create new connection to localhost:3306
3. Run `init-database.sql` script

---

## Backend Setup (Spring Boot)

### Step 1: Navigate to Backend Directory
```bash
cd "c:\Users\Vijay Yadav\OneDrive\Desktop\Angular\hightech-news-backend"
```

### Step 2: Update Database Configuration (if needed)

Edit `src/main/resources/application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hightech_news_db?useSSL=false&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
```

### Step 3: Build Backend

**First Build (with dependencies):**
```bash
mvn clean install -DskipTests
```

**Subsequent Builds:**
```bash
mvn clean build
# or
mvn compile
```

### Step 4: Run Backend

**Option A: Using Maven**
```bash
mvn spring-boot:run
```

**Option B: Using JAR**
```bash
# First build JAR
mvn clean package -DskipTests

# Then run
java -jar target/hightech-news-backend-1.0.0.jar
```

**Expected Output:**
```
Started HighTechNewsApplication in 5.234 seconds
Tomcat started on port(s): 8080 (http)
```

**Backend URL:** `http://localhost:8080/api`

---

## Frontend Setup (Angular)

### Step 1: Navigate to Frontend Directory
```bash
cd "c:\Users\Vijay Yadav\OneDrive\Desktop\Angular\hightech-news"
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Update API Configuration

Edit `src/app/core/services/news.service.ts`:

Change from:
```typescript
private apiUrl = '/assets/data/news.json';
```

To:
```typescript
private apiUrl = 'http://localhost:8080/api/news';
```

### Step 4: Run Frontend

**Development Server:**
```bash
ng serve
# or for watch mode
ng serve --watch
```

**Production Build:**
```bash
ng build --configuration production
```

**Frontend URL:** `http://localhost:4200`

---

## API Endpoints

### Base URL
```
http://localhost:8080/api
```

### News Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/news` | Get all news (paginated) |
| GET | `/news/:id` | Get single news article |
| GET | `/news/category/:category` | Get news by category |
| GET | `/news/search?query=keyword` | Search news |
| GET | `/news/trending` | Get trending news |
| POST | `/news` | Create news (admin) |
| PUT | `/news/:id` | Update news (admin) |
| DELETE | `/news/:id` | Delete news (admin) |

### Category Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/categories` | Get all categories |
| GET | `/categories/:id` | Get category by ID |
| POST | `/categories` | Create category (admin) |

### Query Parameters

**Pagination:**
```
?page=0&pageSize=12
```

**Search:**
```
?search=AI&category=Technology
```

**Sorting:**
```
?sort=publishedDate,desc
```

---

## Testing the Integration

### Step 1: Start MySQL
```bash
# Windows
net start MySQL80

# macOS/Linux
mysql.server start
```

### Step 2: Start Backend
```bash
cd hightech-news-backend
mvn spring-boot:run
```

Wait for: `Started HighTechNewsApplication in X seconds`

### Step 3: Start Frontend
```bash
cd ../hightech-news
ng serve
```

Wait for: `Application bundle generation complete`

### Step 4: Open in Browser
```
http://localhost:4200
```

### Step 5: Verify API Calls

**In Browser DevTools (F12):**
1. Go to Network tab
2. Refresh page
3. Look for API requests to `localhost:8080/api/news`
4. Verify responses show database data

---

## Troubleshooting

### Issue: MySQL Connection Failed
```
ERROR: Could not get a connection
```

**Solution:**
1. Verify MySQL is running: `mysqladmin -u root ping`
2. Check credentials in `application.properties`
3. Ensure database exists: `CREATE DATABASE hightech_news_db;`

### Issue: Port 8080 Already in Use
```bash
# Use different port
mvn spring-boot:run -Dspring-boot.run.arguments="--server.port=8081"
```

### Issue: Port 4200 Already in Use
```bash
# Use different port
ng serve --port 4300
```

### Issue: CORS Errors
Add to `application.properties`:
```properties
spring.web.cors.allowed-origins=http://localhost:4200
spring.web.cors.allowed-methods=GET,POST,PUT,DELETE,OPTIONS
spring.web.cors.allowed-headers=*
```

### Issue: No Data Loading
1. Check database: `SELECT COUNT(*) FROM news;`
2. Verify API: `curl http://localhost:8080/api/news?page=0&pageSize=10`
3. Check browser console for errors (F12)

---

## Architecture Overview

```
Frontend (Angular)              Backend (Spring Boot)        Database (MySQL)
└─ NewsService                  └─ NewsController            └─ News Table
   ├─ getNews()                    ├─ getAllNews()              ├─ id
   ├─ getNewsById()                ├─ getNewsById()             ├─ title
   ├─ searchNews()                 ├─ searchNews()              ├─ description
   └─ getTrendingNews()            ├─ getTrendingNews()         └─ ...
                                   └─ NewsService
                                      ├─ NewsRepository
                                      └─ Database Queries
```

---

## Development Workflow

### Making Code Changes

**Frontend Changes:**
1. Edit files in `src/app/`
2. Changes auto-reload in browser
3. No rebuild needed

**Backend Changes:**
1. Edit Java files
2. Rebuild: `mvn compile`
3. Restart: `mvn spring-boot:run`

### Database Schema Changes

**To modify database:**
1. Edit SQL in `init-database.sql`
2. Set `spring.jpa.hibernate.ddl-auto=update` in properties
3. Restart backend - changes apply automatically

---

## Deployment

### Build Production Packages

**Frontend:**
```bash
cd hightech-news
ng build --configuration production
# Output: dist/hightech-news/
```

**Backend:**
```bash
cd hightech-news-backend
mvn clean package -DskipTests
# Output: target/hightech-news-backend-1.0.0.jar
```

### Deploy to Server

See `DEPLOYMENT.md` for cloud deployment options (AWS, Google Cloud, Heroku, etc.)

---

## Performance Tips

1. **Frontend**: Lazy load components, use OnPush change detection
2. **Backend**: Add database indexes, use pagination
3. **Database**: Optimize queries, add FULLTEXT indexes
4. **Caching**: Enable browser caching, add Redis for backend

---

## Support & Documentation

- **Frontend Issues**: Check `DEVELOPMENT.md` in `hightech-news/`
- **Backend APIs**: Check Swagger UI at `http://localhost:8080/api/swagger-ui.html`
- **Database Queries**: Run `EXPLAIN` on queries for optimization

---

**Happy Development!** 🚀
