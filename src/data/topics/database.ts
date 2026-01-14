// Database - Complete Resource Collection

export const databaseResources = [
  // ========== NOTES (6) ==========
  {
    id: 'database-note-1',
    title: '🗄️ SQL Fundamentals - Relational Databases',
    content: `# SQL Complete Guide

## What is SQL? 📊
Structured Query Language - the language of databases!

## Basic Queries 🔍
\`\`\`sql
-- SELECT
SELECT * FROM users;
SELECT name, email FROM users;
SELECT * FROM users WHERE age > 18;

-- INSERT
INSERT INTO users (name, email, age)
VALUES ('John Doe', 'john@example.com', 25);

-- UPDATE
UPDATE users 
SET age = 26 
WHERE email = 'john@example.com';

-- DELETE
DELETE FROM users WHERE id = 1;
\`\`\`

## WHERE Clause 🎯
\`\`\`sql
-- Comparison
SELECT * FROM products WHERE price > 100;
SELECT * FROM products WHERE price BETWEEN 50 AND 100;
SELECT * FROM products WHERE category IN ('Electronics', 'Books');

-- Pattern matching
SELECT * FROM users WHERE name LIKE 'John%';
SELECT * FROM users WHERE email LIKE '%@gmail.com';

-- NULL checks
SELECT * FROM users WHERE phone IS NULL;
SELECT * FROM users WHERE phone IS NOT NULL;
\`\`\`

## Joins 🔗
\`\`\`sql
-- INNER JOIN
SELECT users.name, orders.total
FROM users
INNER JOIN orders ON users.id = orders.user_id;

-- LEFT JOIN
SELECT users.name, orders.total
FROM users
LEFT JOIN orders ON users.id = orders.user_id;

-- RIGHT JOIN
SELECT users.name, orders.total
FROM users
RIGHT JOIN orders ON users.id = orders.user_id;
\`\`\`

## Aggregate Functions 📊
\`\`\`sql
SELECT COUNT(*) FROM users;
SELECT AVG(price) FROM products;
SELECT SUM(total) FROM orders;
SELECT MAX(age) FROM users;
SELECT MIN(age) FROM users;

-- GROUP BY
SELECT category, COUNT(*) as count
FROM products
GROUP BY category;

-- HAVING
SELECT category, AVG(price) as avg_price
FROM products
GROUP BY category
HAVING AVG(price) > 100;
\`\`\`

## Subqueries 🎭
\`\`\`sql
-- Subquery in WHERE
SELECT name FROM users
WHERE id IN (
    SELECT user_id FROM orders WHERE total > 1000
);

-- Subquery in SELECT
SELECT 
    name,
    (SELECT COUNT(*) FROM orders WHERE user_id = users.id) as order_count
FROM users;
\`\`\`

## Indexes 🚀
\`\`\`sql
-- Create index
CREATE INDEX idx_email ON users(email);
CREATE INDEX idx_name_age ON users(name, age);

-- Drop index
DROP INDEX idx_email;
\`\`\`

## Transactions 🔄
\`\`\`sql
BEGIN TRANSACTION;

UPDATE accounts SET balance = balance - 100 WHERE id = 1;
UPDATE accounts SET balance = balance + 100 WHERE id = 2;

COMMIT;
-- or ROLLBACK if error
\`\`\``,
    type: 'notes',
    topic: 'Database',
    status: 'approved',
    upvotes: 678,
    downvotes: 18,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '15 min',
    tags: ['sql', 'database', 'queries']
  },

  {
    id: 'database-note-2',
    title: '🗄️ Database Design - Normalization & Schema',
    content: `# Database Design Guide

## Database Design Process 🏗️
1. Requirements Analysis
2. Conceptual Design (ER Diagram)
3. Logical Design (Tables & Relationships)
4. Physical Design (Indexes, Partitions)

## Entity-Relationship Diagram 📊
\`\`\`
[User] ----< [Order] >---- [Product]
  |
  |
  v
[Address]
\`\`\`

## Relationships 🔗

### One-to-One
\`\`\`sql
CREATE TABLE users (
    id INT PRIMARY KEY,
    username VARCHAR(50)
);

CREATE TABLE user_profiles (
    id INT PRIMARY KEY,
    user_id INT UNIQUE,
    bio TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);
\`\`\`

### One-to-Many
\`\`\`sql
CREATE TABLE authors (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE books (
    id INT PRIMARY KEY,
    title VARCHAR(200),
    author_id INT,
    FOREIGN KEY (author_id) REFERENCES authors(id)
);
\`\`\`

### Many-to-Many
\`\`\`sql
CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE courses (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);

CREATE TABLE enrollments (
    student_id INT,
    course_id INT,
    enrolled_date DATE,
    PRIMARY KEY (student_id, course_id),
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);
\`\`\`

## Normalization 📐

### 1NF (First Normal Form)
- Atomic values (no arrays)
- Each column has unique name
- Order doesn't matter

### 2NF (Second Normal Form)
- Must be in 1NF
- No partial dependencies

### 3NF (Third Normal Form)
- Must be in 2NF
- No transitive dependencies

## Data Types 📝
\`\`\`sql
-- Numeric
INT, BIGINT, DECIMAL(10,2), FLOAT

-- String
VARCHAR(255), TEXT, CHAR(10)

-- Date/Time
DATE, TIME, DATETIME, TIMESTAMP

-- Boolean
BOOLEAN

-- JSON
JSON, JSONB
\`\`\`

## Constraints 🔒
\`\`\`sql
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(255) UNIQUE NOT NULL,
    age INT CHECK (age >= 18),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
\`\`\``,
    type: 'notes',
    topic: 'Database',
    status: 'approved',
    upvotes: 534,
    downvotes: 14,
    created_at: '2024-01-19',
    difficulty: 'intermediate',
    readTime: '18 min',
    tags: ['database-design', 'normalization', 'schema']
  },

  {
    id: 'database-note-3',
    title: '🗄️ PostgreSQL - Advanced Features',
    content: `# PostgreSQL Guide

## Why PostgreSQL? 🐘
- Open source & powerful
- ACID compliant
- Advanced features (JSON, Full-text search)
- Great performance

## JSON Support 📦
\`\`\`sql
-- Create table with JSON
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    attributes JSONB
);

-- Insert JSON data
INSERT INTO products (name, attributes)
VALUES ('Laptop', '{"brand": "Dell", "ram": "16GB", "storage": "512GB"}');

-- Query JSON
SELECT * FROM products
WHERE attributes->>'brand' = 'Dell';

SELECT * FROM products
WHERE attributes->'ram' = '"16GB"';
\`\`\`

## Full-Text Search 🔍
\`\`\`sql
-- Create search column
ALTER TABLE articles
ADD COLUMN search_vector tsvector;

-- Update search vector
UPDATE articles
SET search_vector = to_tsvector('english', title || ' ' || content);

-- Search
SELECT * FROM articles
WHERE search_vector @@ to_tsquery('postgresql & database');
\`\`\`

## Window Functions 📊
\`\`\`sql
-- Row number
SELECT 
    name,
    salary,
    ROW_NUMBER() OVER (ORDER BY salary DESC) as rank
FROM employees;

-- Running total
SELECT 
    date,
    amount,
    SUM(amount) OVER (ORDER BY date) as running_total
FROM transactions;

-- Partition
SELECT 
    department,
    name,
    salary,
    AVG(salary) OVER (PARTITION BY department) as dept_avg
FROM employees;
\`\`\`

## Common Table Expressions (CTE) 🎯
\`\`\`sql
WITH high_earners AS (
    SELECT * FROM employees WHERE salary > 100000
)
SELECT department, COUNT(*) 
FROM high_earners
GROUP BY department;
\`\`\`

## Recursive Queries 🔄
\`\`\`sql
-- Organization hierarchy
WITH RECURSIVE org_chart AS (
    SELECT id, name, manager_id, 1 as level
    FROM employees
    WHERE manager_id IS NULL
    
    UNION ALL
    
    SELECT e.id, e.name, e.manager_id, oc.level + 1
    FROM employees e
    JOIN org_chart oc ON e.manager_id = oc.id
)
SELECT * FROM org_chart;
\`\`\``,
    type: 'notes',
    topic: 'Database',
    status: 'approved',
    upvotes: 489,
    downvotes: 12,
    created_at: '2024-01-18',
    difficulty: 'advanced',
    readTime: '16 min',
    tags: ['postgresql', 'advanced', 'json']
  },

  {
    id: 'database-note-4',
    title: '🗄️ NoSQL Databases - MongoDB, Redis, Cassandra',
    content: `# NoSQL Databases Guide

## Types of NoSQL 📊

### Document (MongoDB)
\`\`\`javascript
// Store JSON documents
{
  "_id": "123",
  "name": "John Doe",
  "email": "john@example.com",
  "orders": [
    { "id": 1, "total": 99.99 },
    { "id": 2, "total": 149.99 }
  ]
}
\`\`\`

### Key-Value (Redis)
\`\`\`
SET user:123:name "John Doe"
GET user:123:name
EXPIRE user:123:session 3600
\`\`\`

### Column-Family (Cassandra)
\`\`\`sql
CREATE TABLE users (
    user_id UUID PRIMARY KEY,
    name TEXT,
    email TEXT
);
\`\`\`

### Graph (Neo4j)
\`\`\`cypher
CREATE (john:Person {name: 'John'})
CREATE (jane:Person {name: 'Jane'})
CREATE (john)-[:FOLLOWS]->(jane)
\`\`\`

## When to Use NoSQL? 🤔

### Use NoSQL when:
- Flexible schema needed
- Horizontal scaling required
- High write throughput
- Denormalized data is okay

### Use SQL when:
- Complex queries needed
- ACID transactions required
- Structured data
- Relationships are important

## MongoDB Operations 🍃
\`\`\`javascript
// Insert
db.users.insertOne({
    name: "John",
    email: "john@example.com",
    age: 25
});

// Find
db.users.find({ age: { $gt: 18 } });

// Update
db.users.updateOne(
    { email: "john@example.com" },
    { $set: { age: 26 } }
);

// Delete
db.users.deleteOne({ email: "john@example.com" });

// Aggregation
db.orders.aggregate([
    { $match: { status: "completed" } },
    { $group: { _id: "$user_id", total: { $sum: "$amount" } } },
    { $sort: { total: -1 } }
]);
\`\`\`

## Redis Use Cases 🚀
- Caching
- Session storage
- Real-time analytics
- Pub/Sub messaging
- Rate limiting

\`\`\`javascript
// Caching
await redis.set('user:123', JSON.stringify(user), 'EX', 3600);
const cached = await redis.get('user:123');

// Counter
await redis.incr('page:views');

// List
await redis.lpush('queue:jobs', job);
const job = await redis.rpop('queue:jobs');
\`\`\``,
    type: 'notes',
    topic: 'Database',
    status: 'approved',
    upvotes: 612,
    downvotes: 16,
    created_at: '2024-01-17',
    difficulty: 'intermediate',
    readTime: '14 min',
    tags: ['nosql', 'mongodb', 'redis']
  },

  {
    id: 'database-note-5',
    title: '🗄️ Database Performance - Optimization & Indexing',
    content: `# Database Performance Guide

## Query Optimization 🚀

### Use EXPLAIN
\`\`\`sql
EXPLAIN ANALYZE
SELECT * FROM users WHERE email = 'john@example.com';
\`\`\`

### Avoid SELECT *
\`\`\`sql
-- Bad ❌
SELECT * FROM users;

-- Good ✅
SELECT id, name, email FROM users;
\`\`\`

### Use Indexes
\`\`\`sql
-- Create index on frequently queried columns
CREATE INDEX idx_email ON users(email);
CREATE INDEX idx_created_at ON orders(created_at);

-- Composite index
CREATE INDEX idx_user_date ON orders(user_id, created_at);
\`\`\`

### Limit Results
\`\`\`sql
SELECT * FROM products LIMIT 20 OFFSET 0;
\`\`\`

## Index Types 📊

### B-Tree Index (Default)
- Good for equality and range queries
- Most common type

### Hash Index
- Only equality comparisons
- Very fast for exact matches

### Full-Text Index
- Text search
- Natural language queries

### Partial Index
\`\`\`sql
CREATE INDEX idx_active_users 
ON users(email) 
WHERE active = true;
\`\`\`

## Caching Strategies 💾

### Application-Level Cache
\`\`\`javascript
const cache = new Map();

async function getUser(id) {
    if (cache.has(id)) {
        return cache.get(id);
    }
    
    const user = await db.query('SELECT * FROM users WHERE id = $1', [id]);
    cache.set(id, user);
    return user;
}
\`\`\`

### Redis Cache
\`\`\`javascript
async function getUser(id) {
    // Try cache first
    const cached = await redis.get(\`user:\${id}\`);
    if (cached) return JSON.parse(cached);
    
    // Query database
    const user = await db.query('SELECT * FROM users WHERE id = $1', [id]);
    
    // Store in cache
    await redis.set(\`user:\${id}\`, JSON.stringify(user), 'EX', 3600);
    
    return user;
}
\`\`\`

## Connection Pooling 🏊
\`\`\`javascript
const pool = new Pool({
    host: 'localhost',
    database: 'mydb',
    max: 20, // max connections
    idleTimeoutMillis: 30000
});

const result = await pool.query('SELECT * FROM users');
\`\`\`

## Database Sharding 🔪
Split data across multiple databases

\`\`\`
User 1-1000   → DB1
User 1001-2000 → DB2
User 2001-3000 → DB3
\`\`\`

## Monitoring 📊
- Query execution time
- Slow query log
- Connection pool usage
- Cache hit rate
- Index usage`,
    type: 'notes',
    topic: 'Database',
    status: 'approved',
    upvotes: 723,
    downvotes: 19,
    created_at: '2024-01-16',
    difficulty: 'advanced',
    readTime: '17 min',
    tags: ['performance', 'optimization', 'indexing']
  },

  {
    id: 'database-note-6',
    title: '🗄️ Database Security - Best Practices',
    content: `# Database Security Guide

## SQL Injection Prevention 🛡️

### Bad (Vulnerable) ❌
\`\`\`javascript
const query = \`SELECT * FROM users WHERE email = '\${email}'\`;
db.query(query);
\`\`\`

### Good (Safe) ✅
\`\`\`javascript
const query = 'SELECT * FROM users WHERE email = $1';
db.query(query, [email]);
\`\`\`

## Authentication & Authorization 🔐

### User Roles
\`\`\`sql
-- Create roles
CREATE ROLE readonly;
CREATE ROLE readwrite;

-- Grant permissions
GRANT SELECT ON ALL TABLES IN SCHEMA public TO readonly;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO readwrite;

-- Create user
CREATE USER app_user WITH PASSWORD 'secure_password';
GRANT readwrite TO app_user;
\`\`\`

## Encryption 🔒

### At Rest
- Encrypt database files
- Use encrypted storage

### In Transit
\`\`\`javascript
const pool = new Pool({
    host: 'localhost',
    database: 'mydb',
    ssl: {
        rejectUnauthorized: true,
        ca: fs.readFileSync('ca-cert.pem')
    }
});
\`\`\`

### Column-Level Encryption
\`\`\`sql
-- Store encrypted data
INSERT INTO users (email, ssn)
VALUES ('john@example.com', pgp_sym_encrypt('123-45-6789', 'encryption_key'));

-- Decrypt
SELECT email, pgp_sym_decrypt(ssn, 'encryption_key') as ssn
FROM users;
\`\`\`

## Backup & Recovery 💾
\`\`\`bash
# Backup
pg_dump mydb > backup.sql

# Restore
psql mydb < backup.sql

# Automated backups
0 2 * * * pg_dump mydb > /backups/mydb_$(date +\%Y\%m\%d).sql
\`\`\`

## Audit Logging 📝
\`\`\`sql
-- Enable audit log
CREATE TABLE audit_log (
    id SERIAL PRIMARY KEY,
    user_id INT,
    action VARCHAR(50),
    table_name VARCHAR(50),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Trigger for auditing
CREATE TRIGGER audit_users
AFTER INSERT OR UPDATE OR DELETE ON users
FOR EACH ROW EXECUTE FUNCTION log_audit();
\`\`\`

## Best Practices ✅
1. Use parameterized queries
2. Principle of least privilege
3. Regular backups
4. Encrypt sensitive data
5. Monitor access logs
6. Keep database updated
7. Use strong passwords
8. Limit network access`,
    type: 'notes',
    topic: 'Database',
    status: 'approved',
    upvotes: 567,
    downvotes: 15,
    created_at: '2024-01-15',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['security', 'sql-injection', 'encryption']
  },

  // ========== LABS (5) ==========
  {
    id: 'database-lab-1',
    title: '🧪 Build a Blog Database Schema',
    content: 'Design and implement a complete blog database with users, posts, and comments',
    type: 'labs',
    topic: 'Database',
    status: 'approved',
    difficulty: 'beginner',
    readTime: '45 min',
    tags: ['sql', 'schema-design', 'hands-on']
  },

  {
    id: 'database-lab-2',
    title: '🧪 Complex SQL Queries Workshop',
    content: 'Master joins, subqueries, and aggregations with real-world scenarios',
    type: 'labs',
    topic: 'Database',
    status: 'approved',
    difficulty: 'intermediate',
    readTime: '60 min',
    tags: ['sql', 'queries', 'joins']
  },

  {
    id: 'database-lab-3',
    title: '🧪 MongoDB CRUD Operations',
    content: 'Hands-on practice with MongoDB queries and aggregations',
    type: 'labs',
    topic: 'Database',
    status: 'approved',
    difficulty: 'beginner',
    readTime: '40 min',
    tags: ['mongodb', 'nosql', 'crud']
  },

  {
    id: 'database-lab-4',
    title: '🧪 Database Performance Tuning',
    content: 'Optimize slow queries using indexes and query analysis',
    type: 'labs',
    topic: 'Database',
    status: 'approved',
    difficulty: 'advanced',
    readTime: '75 min',
    tags: ['performance', 'optimization', 'indexing']
  },

  {
    id: 'database-lab-5',
    title: '🧪 Redis Caching Implementation',
    content: 'Implement caching layer with Redis for better performance',
    type: 'labs',
    topic: 'Database',
    status: 'approved',
    difficulty: 'intermediate',
    readTime: '50 min',
    tags: ['redis', 'caching', 'performance']
  },

  // ========== QUIZZES (5) ==========
  {
    id: 'database-quiz-1',
    title: '🎯 SQL Fundamentals Quiz',
    content: 'Test your basic SQL knowledge',
    type: 'quizzes',
    topic: 'Database',
    status: 'approved',
    readTime: '10 min',
    tags: ['sql', 'basics', 'quiz']
  },

  {
    id: 'database-quiz-2',
    title: '🎯 Database Design Challenge',
    content: 'Test your database design and normalization skills',
    type: 'quizzes',
    topic: 'Database',
    status: 'approved',
    readTime: '15 min',
    tags: ['design', 'normalization', 'quiz']
  },

  {
    id: 'database-quiz-3',
    title: '🎯 NoSQL vs SQL Quiz',
    content: 'When to use which database type?',
    type: 'quizzes',
    topic: 'Database',
    status: 'approved',
    readTime: '12 min',
    tags: ['nosql', 'sql', 'comparison']
  },

  {
    id: 'database-quiz-4',
    title: '🎯 Query Optimization Quiz',
    content: 'Identify performance bottlenecks and solutions',
    type: 'quizzes',
    topic: 'Database',
    status: 'approved',
    readTime: '14 min',
    tags: ['performance', 'optimization', 'quiz']
  },

  {
    id: 'database-quiz-5',
    title: '🎯 Database Security Quiz',
    content: 'Test your knowledge of database security practices',
    type: 'quizzes',
    topic: 'Database',
    status: 'approved',
    readTime: '10 min',
    tags: ['security', 'best-practices', 'quiz']
  },

  // ========== GAMES (5) ==========
  {
    id: 'database-game-1',
    title: '🎮 SQL Query Builder Challenge',
    content: 'Build the correct SQL query to solve each scenario',
    type: 'games',
    topic: 'Database',
    status: 'approved',
    readTime: '20 min',
    tags: ['sql', 'queries', 'game']
  },

  {
    id: 'database-game-2',
    title: '🎮 Database Design Simulator',
    content: 'Design optimal database schemas for different applications',
    type: 'games',
    topic: 'Database',
    status: 'approved',
    readTime: '25 min',
    tags: ['design', 'schema', 'game']
  },

  {
    id: 'database-game-3',
    title: '🎮 Performance Tuning Game',
    content: 'Optimize queries and beat the performance benchmarks',
    type: 'games',
    topic: 'Database',
    status: 'approved',
    readTime: '22 min',
    tags: ['performance', 'optimization', 'game']
  },

  {
    id: 'database-game-4',
    title: '🎮 SQL Injection Defense',
    content: 'Protect your database from SQL injection attacks',
    type: 'games',
    topic: 'Database',
    status: 'approved',
    readTime: '18 min',
    tags: ['security', 'sql-injection', 'game']
  },

  {
    id: 'database-game-5',
    title: '🎮 NoSQL Data Modeling',
    content: 'Model data for MongoDB, Redis, and Cassandra',
    type: 'games',
    topic: 'Database',
    status: 'approved',
    readTime: '24 min',
    tags: ['nosql', 'modeling', 'game']
  },

  // ========== PRESENTATIONS (5) ==========
  {
    id: 'database-pres-1',
    title: '📊 SQL vs NoSQL Explained',
    content: 'Visual comparison of database paradigms',
    type: 'presentations',
    topic: 'Database',
    status: 'approved',
    readTime: '12 min',
    tags: ['sql', 'nosql', 'comparison']
  },

  {
    id: 'database-pres-2',
    title: '📊 Database Relationships Visualized',
    content: 'Understanding one-to-one, one-to-many, many-to-many',
    type: 'presentations',
    topic: 'Database',
    status: 'approved',
    readTime: '10 min',
    tags: ['relationships', 'design', 'visual']
  },

  {
    id: 'database-pres-3',
    title: '📊 Indexing Strategies',
    content: 'How indexes work and when to use them',
    type: 'presentations',
    topic: 'Database',
    status: 'approved',
    readTime: '14 min',
    tags: ['indexing', 'performance', 'slides']
  },

  {
    id: 'database-pres-4',
    title: '📊 Transaction & ACID Properties',
    content: 'Visual guide to database transactions',
    type: 'presentations',
    topic: 'Database',
    status: 'approved',
    readTime: '11 min',
    tags: ['transactions', 'acid', 'concepts']
  },

  {
    id: 'database-pres-5',
    title: '📊 Scaling Databases',
    content: 'Vertical vs horizontal scaling, sharding, replication',
    type: 'presentations',
    topic: 'Database',
    status: 'approved',
    readTime: '16 min',
    tags: ['scaling', 'architecture', 'performance']
  },
]

export default databaseResources
