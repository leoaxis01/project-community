// Full Stack Development - Complete Resource Collection

export const fullstackResources = [
  // ========== NOTES (6) ==========
  {
    id: 'fullstack-note-1',
    title: '🌐 Full Stack Development Fundamentals',
    content: `# Full Stack Development Introduction

## What is Full Stack? 🎯
Building both frontend (client-side) and backend (server-side) of web applications!

## Full Stack Components 🏗️
- **Frontend**: HTML, CSS, JavaScript, React/Vue/Angular
- **Backend**: Node.js, Python, Java, PHP
- **Database**: SQL (PostgreSQL, MySQL) or NoSQL (MongoDB)
- **DevOps**: Git, Docker, CI/CD
- **APIs**: REST, GraphQL

## Popular Stacks 🔥
- **MERN**: MongoDB, Express, React, Node.js
- **MEAN**: MongoDB, Express, Angular, Node.js
- **LAMP**: Linux, Apache, MySQL, PHP
- **Django**: Python, Django, PostgreSQL
- **Ruby on Rails**: Ruby, Rails, PostgreSQL

## Skills Required 💪
- Frontend frameworks
- Backend languages
- Database management
- API design
- Version control
- Deployment
- Security basics`,
    type: 'notes',
    topic: 'Full Stack',
    status: 'approved',
    upvotes: 892,
    downvotes: 21,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['fullstack', 'fundamentals', 'web-development']
  },

  {
    id: 'fullstack-note-2',
    title: '⚛️ MERN Stack Complete Guide',
    content: `# MERN Stack Development

## Stack Overview 🎯
MongoDB + Express.js + React + Node.js = Full Stack JavaScript!

## MongoDB Setup 🍃
\`\`\`javascript
// Connect to MongoDB
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/myapp');

// Define Schema
const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model('User', userSchema);
\`\`\`

## Express.js Backend 🚀
\`\`\`javascript
const express = require('express');
const app = express();

app.use(express.json());

// Routes
app.get('/api/users', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

app.post('/api/users', async (req, res) => {
  const user = new User(req.body);
  await user.save();
  res.status(201).json(user);
});

app.listen(5000, () => console.log('Server running'));
\`\`\`

## React Frontend ⚛️
\`\`\`javascript
import { useState, useEffect } from 'react';

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      {users.map(user => (
        <div key={user._id}>{user.name}</div>
      ))}
    </div>
  );
}
\`\`\``,
    type: 'notes',
    topic: 'Full Stack',
    status: 'approved',
    upvotes: 1023,
    downvotes: 24,
    created_at: '2024-01-19',
    difficulty: 'intermediate',
    readTime: '25 min',
    tags: ['mern', 'mongodb', 'react', 'nodejs']
  }
];