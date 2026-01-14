// System Design - Complete Resource Collection

export const systemDesignResources = [
  {
    id: 'sysdesign-note-1',
    title: '🏗️ System Design Fundamentals',
    content: `# System Design Introduction

## What is System Design? 🎯
Designing scalable, reliable, and maintainable software systems!

## Key Concepts 💡
- **Scalability**: Handle growing load
- **Reliability**: System works correctly
- **Availability**: System is accessible
- **Maintainability**: Easy to modify
- **Performance**: Fast response times

## Design Principles 📋
1. Start with requirements
2. Estimate scale
3. Define APIs
4. Design data model
5. High-level design
6. Detailed design
7. Identify bottlenecks
8. Scale the design

## Common Components 🔧
- Load Balancers
- Caching (Redis, Memcached)
- Databases (SQL, NoSQL)
- Message Queues (Kafka, RabbitMQ)
- CDN (Content Delivery Network)
- Microservices`,
    type: 'notes',
    topic: 'System Design',
    status: 'approved',
    upvotes: 1456,
    downvotes: 32,
    created_at: '2024-01-20',
    difficulty: 'advanced',
    readTime: '20 min',
    tags: ['system-design', 'architecture', 'scalability']
  },

  {
    id: 'sysdesign-lab-1',
    title: '🧪 Design URL Shortener',
    content: `# Design URL Shortener (like bit.ly)

## Requirements 📋
- Shorten long URLs
- Redirect to original URL
- 100M URLs per month
- Low latency (<100ms)

## API Design 🔌
\`\`\`
POST /api/shorten
Body: { "url": "https://example.com/very/long/url" }
Response: { "shortUrl": "bit.ly/abc123" }

GET /abc123
Response: Redirect to original URL
\`\`\`

## Database Schema 💾
\`\`\`sql
CREATE TABLE urls (
  id BIGINT PRIMARY KEY,
  short_code VARCHAR(10) UNIQUE,
  original_url TEXT,
  created_at TIMESTAMP,
  expires_at TIMESTAMP,
  click_count INT DEFAULT 0
);

CREATE INDEX idx_short_code ON urls(short_code);
\`\`\`

## URL Encoding Algorithm 🔐
\`\`\`javascript
function encodeUrl(id) {
  const chars = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let shortCode = '';
  while (id > 0) {
    shortCode = chars[id % 62] + shortCode;
    id = Math.floor(id / 62);
  }
  return shortCode || '0';
}
\`\`\`

## Architecture 🏗️
\`\`\`
Client → Load Balancer → App Servers → Cache (Redis) → Database
\`\`\`

## Scaling Strategy 📈
- Cache popular URLs
- Database sharding by hash
- CDN for static content
- Rate limiting per user`,
    type: 'labs',
    topic: 'System Design',
    status: 'approved',
    upvotes: 1234,
    downvotes: 28,
    created_at: '2024-01-19',
    difficulty: 'advanced',
    readTime: '35 min',
    tags: ['system-design', 'url-shortener', 'scalability']
  },

  {
    id: 'sysdesign-quiz-1',
    title: '🎯 System Design Quiz',
    content: `Test your system design knowledge!

**Q1: What is horizontal scaling?**
a) Adding more CPU/RAM to server
b) Adding more servers ✓
c) Optimizing code
d) Using faster database

**Q2: What is CAP theorem?**
a) Consistency, Availability, Partition tolerance ✓
b) Cache, API, Performance
c) CPU, API, Protocol
d) Code, Architecture, Performance

**Q3: When to use NoSQL over SQL?**
a) Need ACID transactions
b) Complex joins required
c) Flexible schema, high scalability ✓
d) Small dataset

**Q4: What does CDN do?**
a) Stores database backups
b) Caches content closer to users ✓
c) Balances server load
d) Encrypts data

**Q5: Purpose of load balancer?**
a) Store data
b) Distribute traffic across servers ✓
c) Cache responses
d) Encrypt traffic

**Score: 5/5 = System Design Pro! 🏆**`,
    type: 'quizzes',
    topic: 'System Design',
    status: 'approved',
    upvotes: 892,
    downvotes: 21,
    created_at: '2024-01-18',
    difficulty: 'advanced',
    readTime: '5 min',
    tags: ['quiz', 'system-design', 'concepts']
  }
];
