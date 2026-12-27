CREATE TABLE IF NOT EXISTS pages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  fb_page_id VARCHAR(100) NOT NULL,
  access_token TEXT,
  active TINYINT(1) DEFAULT 1,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS posts (
  id INT AUTO_INCREMENT PRIMARY KEY,
  page_id INT NOT NULL,
  idea TEXT,
  content TEXT NOT NULL,
  scheduled_at DATETIME NOT NULL,
  status ENUM('draft','scheduled','published','failed') DEFAULT 'draft',
  fb_post_id VARCHAR(120) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (page_id) REFERENCES pages(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS settings (
  id INT PRIMARY KEY DEFAULT 1,
  site_name VARCHAR(255) DEFAULT 'ROVAN AI Marketing',
  site_password VARCHAR(255) DEFAULT '',
  ai_api_key TEXT,
  default_publish_time VARCHAR(10) DEFAULT '14:00'
);

INSERT IGNORE INTO settings (id, site_name) VALUES (1, 'ROVAN AI Marketing');
