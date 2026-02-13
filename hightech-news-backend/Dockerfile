# Build Stage
FROM maven:3.8.1-openjdk-17 AS builder
WORKDIR /app
COPY pom.xml .
RUN mvn dependency:go-offline
COPY . .
RUN mvn clean package -DskipTests

# Runtime Stage
FROM openjdk:17-jdk-slim
WORKDIR /app
COPY --from=builder /app/target/hightech-news-backend-1.0.0.jar .
EXPOSE 8080
CMD ["java", "-jar", "hightech-news-backend-1.0.0.jar"]
