-- HighTech News Database Schema and Data

-- Create database
CREATE DATABASE IF NOT EXISTS hightech_news_db;
USE hightech_news_db;

-- Create news table
CREATE TABLE IF NOT EXISTS news (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description VARCHAR(500) NOT NULL,
    content LONGTEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    author VARCHAR(100) NOT NULL,
    published_date DATETIME NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    views BIGINT DEFAULT 0,
    likes BIGINT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_category (category),
    INDEX idx_published_date (published_date),
    FULLTEXT INDEX ft_search (title, description, content)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Create category table (optional)
CREATE TABLE IF NOT EXISTS category (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insert initial news data
INSERT INTO news (title, description, content, category, author, published_date, image_url, views, likes) VALUES
('ChatGPT-4 Revolutionizes AI Development', 'OpenAI released ChatGPT-4 with major improvements in reasoning and accuracy.', 'ChatGPT-4 is the latest version of OpenAI\'s language model. It features improved reasoning, better context understanding, and enhanced safety measures. The model can handle longer context windows and provides more coherent responses.', 'AI', 'John Tech', NOW(), 'https://via.placeholder.com/400x250?text=ChatGPT-4', 1250, 340),
('Google Quantum Chip Achieves Breakthrough', 'Google announces Willow chip with unprecedented quantum computing capabilities.', 'Google\'s new Willow quantum chip demonstrates significant advances in quantum error correction. The chip can perform calculations that would take classical computers thousands of years to complete.', 'AI', 'Sarah Chen', DATE_SUB(NOW(), INTERVAL 2 DAY), 'https://via.placeholder.com/400x250?text=Google+Quantum', 980, 245),
('React 19 Released with New Features', 'Facebook releases React 19 with server components and improved performance.', 'React 19 introduces server components, automatic batching improvements, and better developer experience. The framework continues to be the most popular frontend library.', 'Web', 'Mike Johnson', DATE_SUB(NOW(), INTERVAL 5 DAY), 'https://via.placeholder.com/400x250?text=React+19', 2100, 580),
('AWS Introduces New Cloud Services', 'Amazon Web Services launches suite of new cloud computing services for enterprises.', 'AWS announces new services including improved database options, enhanced security features, and better cost optimization tools. These services aim to reduce cloud infrastructure costs by up to 40%.', 'Cloud', 'Emily Rodriguez', DATE_SUB(NOW(), INTERVAL 7 DAY), 'https://via.placeholder.com/400x250?text=AWS+Services', 1650, 420),
('Microsoft Azure Expands AI Integration', 'Azure adds more AI capabilities to its cloud platform.', 'Microsoft integrates advanced AI models into Azure, making them accessible to enterprise customers. This includes OpenAI models and Microsoft\'s own Copilot services.', 'Cloud', 'David Lee', DATE_SUB(NOW(), INTERVAL 10 DAY), 'https://via.placeholder.com/400x250?text=Azure+AI', 890, 210),
('5G Mobile Networks Reach 50% Global Coverage', 'Major telecommunications companies expand 5G infrastructure worldwide.', '5G networks now cover over 50% of the global population. Speeds average 100-200 Mbps, with some areas reaching gigabit speeds. IoT and mobile applications are being revolutionized.', 'Mobile', 'Alex Kumar', DATE_SUB(NOW(), INTERVAL 12 DAY), 'https://via.placeholder.com/400x250?text=5G+Networks', 2340, 650),
('iOS 18 Features New Privacy Controls', 'Apple releases iOS 18 with enhanced user privacy and security features.', 'iOS 18 introduces on-device processing for AI features, end-to-end encryption for more services, and granular privacy controls. Users gain more transparency on app data usage.', 'Mobile', 'Lisa Wong', DATE_SUB(NOW(), INTERVAL 15 DAY), 'https://via.placeholder.com/400x250?text=iOS+18', 1780, 490),
('Cybersecurity Threats Increase by 40%', 'Security researchers report significant rise in cyber attacks in 2025.', 'New ransomware variants and AI-powered attacks are becoming more sophisticated. Organizations should implement zero-trust security models and conduct regular security audits.', 'Cybersecurity', 'Thomas Anderson', DATE_SUB(NOW(), INTERVAL 18 DAY), 'https://via.placeholder.com/400x250?text=Cybersecurity', 2500, 720),
('Zero Trust Architecture Becomes Industry Standard', 'Companies adopt zero trust security model to combat cyber threats.', 'Zero trust architecture assumes no user or device is trustworthy by default. Organizations implementing this model see 60% reduction in security incidents.', 'Cybersecurity', 'Jessica Brown', DATE_SUB(NOW(), INTERVAL 20 DAY), 'https://via.placeholder.com/400x250?text=Zero+Trust', 1420, 380),
('Web3 Development Tools Mature', 'New framework and tools make Web3 development more accessible.', 'Developers can now build decentralized applications more easily with improved tooling. Smart contract security and UX improvements are making Web3 mainstream.', 'Web', 'Carlos Mendez', DATE_SUB(NOW(), INTERVAL 22 DAY), 'https://via.placeholder.com/400x250?text=Web3+Tools', 945, 265);

-- Insert categories
INSERT INTO category (name, description) VALUES
('AI', 'Artificial Intelligence and Machine Learning'),
('Web', 'Web Development and Frontend Technologies'),
('Cloud', 'Cloud Computing and Infrastructure'),
('Mobile', 'Mobile Development and Applications'),
('Cybersecurity', 'Security and Privacy Technologies'),
('IoT', 'Internet of Things and Connected Devices'),
('Blockchain', 'Blockchain and Cryptocurrency'),
('DevOps', 'Development Operations and CI/CD');

-- Add indexes for better performance
ALTER TABLE news ADD FULLTEXT INDEX ft_title (title);
ALTER TABLE news ADD FULLTEXT INDEX ft_description (description);

-- Update statistics
ANALYZE TABLE news;
ANALYZE TABLE category;
