// Backend Development - Complete Resource Collection

export const backendResources = [
  // ========== NOTES (6) ==========
  {
    id: 'backend-note-1',
    title: '🚀 Node.js Fundamentals - Server-Side JavaScript',
    content: `# Node.js Complete Guide

## What is Node.js? 🤔
Node.js lets you run JavaScript on the server! Built on Chrome's V8 engine.

## Why Node.js? 💡
- Fast & scalable
- Same language (JS) for frontend & backend
- Huge npm ecosystem
- Perfect for real-time apps

## Installation ⚙️
\`\`\`bash
# Check if installed
node --version
npm --version

# Install from nodejs.org
\`\`\`

## Your First Server 🎯
\`\`\`javascript
// server.js
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Hello World!');
});

server.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
\`\`\`

## Express.js Framework 🚂
\`\`\`javascript
const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.json({ message: 'Welcome!' });
});

app.post('/users', (req, res) => {
    const { name, email } = req.body;
    res.json({ id: 1, name, email });
});

app.listen(3000);
\`\`\`

## REST API Example 🌐
\`\`\`javascript
// GET all users
app.get('/api/users', async (req, res) => {
    const users = await User.find();
    res.json(users);
});

// GET single user
app.get('/api/users/:id', async (req, res) => {
    const user = await User.findById(req.params.id);
    res.json(user);
});

// CREATE user
app.post('/api/users', async (req, res) => {
    const user = await User.create(req.body);
    res.status(201).json(user);
});

// UPDATE user
app.put('/api/users/:id', async (req, res) => {
    const user = await User.findByIdAndUpdate(
        req.params.id, 
        req.body, 
        { new: true }
    );
    res.json(user);
});

// DELETE user
app.delete('/api/users/:id', async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.status(204).send();
});
\`\`\`

## Middleware 🔧
\`\`\`javascript
// Logger middleware
app.use((req, res, next) => {
    console.log(\`\${req.method} \${req.url}\`);
    next();
});

// Auth middleware
const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization;
    if (!token) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    next();
};

app.get('/protected', authMiddleware, (req, res) => {
    res.json({ message: 'Secret data' });
});
\`\`\`

## Error Handling ⚠️
\`\`\`javascript
// Error middleware (must be last)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        error: 'Something went wrong!' 
    });
});
\`\`\`

## Practice Project 💪
Build a Blog API with:
- User authentication
- CRUD operations for posts
- Comments system
- File uploads
- Rate limiting`,
    type: 'notes',
    topic: 'Backend',
    status: 'approved',
    upvotes: 567,
    downvotes: 14,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['nodejs', 'express', 'api']
  },

  {
    id: 'backend-note-2',
    title: '🗄️ MongoDB & Mongoose - NoSQL Database',
    content: `# MongoDB Complete Guide

## What is MongoDB? 🍃
A NoSQL database that stores data in JSON-like documents.

## Installation 📦
\`\`\`bash
npm install mongodb mongoose
\`\`\`

## Connect to MongoDB 🔌
\`\`\`javascript
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/myapp', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});
\`\`\`

## Define Schema 📋
\`\`\`javascript
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },
    age: {
        type: Number,
        min: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const User = mongoose.model('User', userSchema);
\`\`\`

## CRUD Operations 🔧
\`\`\`javascript
// CREATE
const user = await User.create({
    name: 'John Doe',
    email: 'john@example.com',
    age: 25
});

// READ
const users = await User.find();
const john = await User.findOne({ email: 'john@example.com' });
const youngUsers = await User.find({ age: { $lt: 30 } });

// UPDATE
await User.updateOne(
    { email: 'john@example.com' },
    { age: 26 }
);

// DELETE
await User.deleteOne({ email: 'john@example.com' });
\`\`\`

## Query Operators 🔍
\`\`\`javascript
// Comparison
User.find({ age: { $gt: 18 } })  // greater than
User.find({ age: { $gte: 18 } }) // greater than or equal
User.find({ age: { $lt: 65 } })  // less than
User.find({ age: { $lte: 65 } }) // less than or equal
User.find({ age: { $ne: 25 } })  // not equal

// Logical
User.find({ 
    $or: [
        { age: { $lt: 18 } },
        { age: { $gt: 65 } }
    ]
})

// Array
User.find({ tags: { $in: ['developer', 'designer'] } })
\`\`\`

## Relationships 🔗
\`\`\`javascript
// One-to-Many
const postSchema = new mongoose.Schema({
    title: String,
    content: String,
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
});

// Populate
const posts = await Post.find().populate('author');
\`\`\`

## Indexing 📊
\`\`\`javascript
userSchema.index({ email: 1 });
userSchema.index({ name: 'text' });
\`\`\``,
    type: 'notes',
    topic: 'Backend',
    status: 'approved',
    upvotes: 489,
    downvotes: 11,
    created_at: '2024-01-19',
    difficulty: 'intermediate',
    readTime: '14 min',
    tags: ['mongodb', 'mongoose', 'database']
  },

  {
    id: 'backend-note-3',
    title: '🔐 Authentication & JWT - Secure Your API',
    content: `# Authentication Complete Guide

## What is JWT? 🎫
JSON Web Token - a secure way to transmit information between parties.

## JWT Structure
\`\`\`
header.payload.signature
\`\`\`

## Installation 📦
\`\`\`bash
npm install jsonwebtoken bcryptjs
\`\`\`

## User Registration 📝
\`\`\`javascript
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

app.post('/register', async (req, res) => {
    const { email, password } = req.body;
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user
    const user = await User.create({
        email,
        password: hashedPassword
    });
    
    res.status(201).json({ message: 'User created' });
});
\`\`\`

## User Login 🔑
\`\`\`javascript
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Check password
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Generate token
    const token = jwt.sign(
        { userId: user._id },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
    );
    
    res.json({ token });
});
\`\`\`

## Auth Middleware 🛡️
\`\`\`javascript
const authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        
        if (!token) {
            return res.status(401).json({ error: 'No token provided' });
        }
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        
        next();
    } catch (error) {
        res.status(401).json({ error: 'Invalid token' });
    }
};

// Protected route
app.get('/profile', authMiddleware, async (req, res) => {
    const user = await User.findById(req.userId);
    res.json(user);
});
\`\`\`

## Refresh Tokens 🔄
\`\`\`javascript
// Generate both tokens
const accessToken = jwt.sign({ userId }, SECRET, { expiresIn: '15m' });
const refreshToken = jwt.sign({ userId }, REFRESH_SECRET, { expiresIn: '7d' });

// Refresh endpoint
app.post('/refresh', async (req, res) => {
    const { refreshToken } = req.body;
    
    const decoded = jwt.verify(refreshToken, REFRESH_SECRET);
    const newAccessToken = jwt.sign(
        { userId: decoded.userId },
        SECRET,
        { expiresIn: '15m' }
    );
    
    res.json({ accessToken: newAccessToken });
});
\`\`\``,
    type: 'notes',
    topic: 'Backend',
    status: 'approved',
    upvotes: 612,
    downvotes: 16,
    created_at: '2024-01-18',
    difficulty: 'intermediate',
    readTime: '16 min',
    tags: ['auth', 'jwt', 'security']
  },

  {
    id: 'backend-note-4',
    title: '🐍 Python Flask - Web Framework',
    content: `# Flask Complete Guide

## What is Flask? 🌶️
A lightweight Python web framework - perfect for APIs and small apps.

## Installation 📦
\`\`\`bash
pip install flask
\`\`\`

## Hello World 👋
\`\`\`python
from flask import Flask

app = Flask(__name__)

@app.route('/')
def hello():
    return 'Hello World!'

if __name__ == '__main__':
    app.run(debug=True)
\`\`\`

## Routes & Methods 🛣️
\`\`\`python
@app.route('/users', methods=['GET'])
def get_users():
    return {'users': []}

@app.route('/users', methods=['POST'])
def create_user():
    data = request.json
    return {'id': 1, **data}, 201

@app.route('/users/<int:id>', methods=['GET'])
def get_user(id):
    return {'id': id, 'name': 'John'}
\`\`\`

## Request Data 📥
\`\`\`python
from flask import request

@app.route('/search')
def search():
    # Query params: /search?q=python
    query = request.args.get('q')
    
    # JSON body
    data = request.json
    
    # Form data
    username = request.form.get('username')
    
    # Headers
    auth = request.headers.get('Authorization')
    
    return {'query': query}
\`\`\`

## Response Types 📤
\`\`\`python
from flask import jsonify, render_template, redirect

# JSON
@app.route('/api/data')
def api_data():
    return jsonify({'key': 'value'})

# HTML
@app.route('/page')
def page():
    return render_template('index.html')

# Redirect
@app.route('/old')
def old_route():
    return redirect('/new')
\`\`\`

## Database with SQLAlchemy 🗄️
\`\`\`python
from flask_sqlalchemy import SQLAlchemy

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///app.db'
db = SQLAlchemy(app)

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True)
    email = db.Column(db.String(120), unique=True)

# Create tables
with app.app_context():
    db.create_all()

# CRUD
@app.route('/users', methods=['POST'])
def create_user():
    user = User(
        username=request.json['username'],
        email=request.json['email']
    )
    db.session.add(user)
    db.session.commit()
    return {'id': user.id}, 201
\`\`\``,
    type: 'notes',
    topic: 'Backend',
    status: 'approved',
    upvotes: 445,
    downvotes: 12,
    created_at: '2024-01-17',
    difficulty: 'beginner',
    readTime: '13 min',
    tags: ['python', 'flask', 'api']
  },

  {
    id: 'backend-note-5',
    title: '🔄 RESTful API Design - Best Practices',
    content: `# REST API Design Guide

## What is REST? 🌐
Representational State Transfer - architectural style for APIs.

## HTTP Methods 📋
\`\`\`
GET    - Read data
POST   - Create data
PUT    - Update (replace) data
PATCH  - Update (modify) data
DELETE - Delete data
\`\`\`

## URL Structure 🏗️
\`\`\`
Good ✅
GET    /api/users
GET    /api/users/123
POST   /api/users
PUT    /api/users/123
DELETE /api/users/123

Bad ❌
GET    /api/getUsers
POST   /api/createUser
GET    /api/user/delete/123
\`\`\`

## Status Codes 📊
\`\`\`
200 OK - Success
201 Created - Resource created
204 No Content - Success, no data
400 Bad Request - Invalid input
401 Unauthorized - Not authenticated
403 Forbidden - Not authorized
404 Not Found - Resource doesn't exist
500 Internal Server Error - Server error
\`\`\`

## Request/Response Format 📝
\`\`\`javascript
// Request
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com"
}

// Response
HTTP/1.1 201 Created
Content-Type: application/json

{
  "id": 123,
  "name": "John Doe",
  "email": "john@example.com",
  "createdAt": "2024-01-20T10:00:00Z"
}
\`\`\`

## Pagination 📄
\`\`\`javascript
GET /api/users?page=2&limit=20

{
  "data": [...],
  "pagination": {
    "page": 2,
    "limit": 20,
    "total": 150,
    "pages": 8
  }
}
\`\`\`

## Filtering & Sorting 🔍
\`\`\`
GET /api/users?role=admin&sort=createdAt&order=desc
\`\`\`

## Error Handling ⚠️
\`\`\`javascript
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": {
      "field": "email",
      "value": "invalid-email"
    }
  }
}
\`\`\`

## Versioning 🔢
\`\`\`
/api/v1/users
/api/v2/users
\`\`\``,
    type: 'notes',
    topic: 'Backend',
    status: 'approved',
    upvotes: 523,
    downvotes: 13,
    created_at: '2024-01-16',
    difficulty: 'intermediate',
    readTime: '11 min',
    tags: ['rest', 'api-design', 'best-practices']
  },

  {
    id: 'backend-note-6',
    title: '⚡ GraphQL Basics - Modern API Query Language',
    content: `# GraphQL Complete Guide

## What is GraphQL? 🚀
A query language for APIs - request exactly what you need!

## REST vs GraphQL 🆚
\`\`\`
REST:
GET /users/123
GET /users/123/posts
GET /posts/456/comments

GraphQL:
query {
  user(id: 123) {
    name
    posts {
      title
      comments {
        text
      }
    }
  }
}
\`\`\`

## Schema Definition 📋
\`\`\`graphql
type User {
  id: ID!
  name: String!
  email: String!
  posts: [Post!]!
}

type Post {
  id: ID!
  title: String!
  content: String!
  author: User!
}

type Query {
  user(id: ID!): User
  users: [User!]!
  post(id: ID!): Post
}

type Mutation {
  createUser(name: String!, email: String!): User!
  updateUser(id: ID!, name: String): User!
  deleteUser(id: ID!): Boolean!
}
\`\`\`

## Queries 🔍
\`\`\`graphql
# Get specific fields
query {
  user(id: "123") {
    name
    email
  }
}

# With variables
query GetUser($id: ID!) {
  user(id: $id) {
    name
    posts {
      title
    }
  }
}
\`\`\`

## Mutations ✏️
\`\`\`graphql
mutation {
  createUser(name: "John", email: "john@example.com") {
    id
    name
  }
}
\`\`\`

## Apollo Server Setup 🛠️
\`\`\`javascript
const { ApolloServer, gql } = require('apollo-server');

const typeDefs = gql\`
  type User {
    id: ID!
    name: String!
  }
  
  type Query {
    users: [User!]!
  }
\`;

const resolvers = {
  Query: {
    users: () => [
      { id: '1', name: 'John' },
      { id: '2', name: 'Jane' }
    ]
  }
};

const server = new ApolloServer({ typeDefs, resolvers });
server.listen().then(({ url }) => {
  console.log(\`Server ready at \${url}\`);
});
\`\`\``,
    type: 'notes',
    topic: 'Backend',
    status: 'approved',
    upvotes: 478,
    downvotes: 15,
    created_at: '2024-01-15',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['graphql', 'api', 'apollo']
  },

  // ========== LABS (5) ==========
  {
    id: 'backend-lab-1',
    title: '🧪 Build Your First REST API with Express',
    content: 'Create a complete CRUD API for a todo application',
    type: 'labs',
    topic: 'Backend',
    status: 'approved',
    difficulty: 'beginner',
    readTime: '45 min',
    tags: ['express', 'api', 'hands-on']
  },

  {
    id: 'backend-lab-2',
    title: '🧪 MongoDB Integration - User Management System',
    content: 'Build a user management system with MongoDB and Mongoose',
    type: 'labs',
    topic: 'Backend',
    status: 'approved',
    difficulty: 'intermediate',
    readTime: '60 min',
    tags: ['mongodb', 'mongoose', 'database']
  },

  {
    id: 'backend-lab-3',
    title: '🧪 JWT Authentication Implementation',
    content: 'Implement complete authentication system with JWT tokens',
    type: 'labs',
    topic: 'Backend',
    status: 'approved',
    difficulty: 'intermediate',
    readTime: '50 min',
    tags: ['jwt', 'auth', 'security']
  },

  {
    id: 'backend-lab-4',
    title: '🧪 File Upload with Multer',
    content: 'Handle file uploads and store them in cloud storage',
    type: 'labs',
    topic: 'Backend',
    status: 'approved',
    difficulty: 'intermediate',
    readTime: '40 min',
    tags: ['multer', 'upload', 'storage']
  },

  {
    id: 'backend-lab-5',
    title: '🧪 Real-time Chat with Socket.io',
    content: 'Build a real-time chat application using WebSockets',
    type: 'labs',
    topic: 'Backend',
    status: 'approved',
    difficulty: 'advanced',
    readTime: '75 min',
    tags: ['socketio', 'realtime', 'websockets']
  },

  // ========== QUIZZES (5) ==========
  {
    id: 'backend-quiz-1',
    title: '🎯 Node.js Fundamentals Quiz',
    content: 'Test your knowledge of Node.js basics',
    type: 'quizzes',
    topic: 'Backend',
    status: 'approved',
    readTime: '10 min',
    tags: ['nodejs', 'basics', 'quiz']
  },

  {
    id: 'backend-quiz-2',
    title: '🎯 Express.js Routing Challenge',
    content: 'Master Express routing and middleware concepts',
    type: 'quizzes',
    topic: 'Backend',
    status: 'approved',
    readTime: '12 min',
    tags: ['express', 'routing', 'quiz']
  },

  {
    id: 'backend-quiz-3',
    title: '🎯 MongoDB Query Master',
    content: 'Test your MongoDB query skills',
    type: 'quizzes',
    topic: 'Backend',
    status: 'approved',
    readTime: '15 min',
    tags: ['mongodb', 'queries', 'quiz']
  },

  {
    id: 'backend-quiz-4',
    title: '🎯 REST API Design Principles',
    content: 'Evaluate your understanding of RESTful design',
    type: 'quizzes',
    topic: 'Backend',
    status: 'approved',
    readTime: '10 min',
    tags: ['rest', 'api-design', 'quiz']
  },

  {
    id: 'backend-quiz-5',
    title: '🎯 Authentication & Security Quiz',
    content: 'Test your knowledge of backend security practices',
    type: 'quizzes',
    topic: 'Backend',
    status: 'approved',
    readTime: '12 min',
    tags: ['security', 'auth', 'quiz']
  },

  // ========== GAMES (5) ==========
  {
    id: 'backend-game-1',
    title: '🎮 API Builder Challenge',
    content: 'Build the perfect API by making the right architectural decisions',
    type: 'games',
    topic: 'Backend',
    status: 'approved',
    readTime: '20 min',
    tags: ['api', 'game', 'interactive']
  },

  {
    id: 'backend-game-2',
    title: '🎮 Database Design Quest',
    content: 'Design optimal database schemas for different scenarios',
    type: 'games',
    topic: 'Backend',
    status: 'approved',
    readTime: '25 min',
    tags: ['database', 'design', 'game']
  },

  {
    id: 'backend-game-3',
    title: '🎮 Security Defender',
    content: 'Protect your API from common security vulnerabilities',
    type: 'games',
    topic: 'Backend',
    status: 'approved',
    readTime: '20 min',
    tags: ['security', 'game', 'vulnerabilities']
  },

  {
    id: 'backend-game-4',
    title: '🎮 Performance Optimizer',
    content: 'Optimize API performance by making smart choices',
    type: 'games',
    topic: 'Backend',
    status: 'approved',
    readTime: '18 min',
    tags: ['performance', 'optimization', 'game']
  },

  {
    id: 'backend-game-5',
    title: '🎮 Microservices Architect',
    content: 'Design and scale a microservices architecture',
    type: 'games',
    topic: 'Backend',
    status: 'approved',
    readTime: '30 min',
    tags: ['microservices', 'architecture', 'game']
  },

  // ========== PRESENTATIONS (5) ==========
  {
    id: 'backend-pres-1',
    title: '📊 Node.js Architecture Explained',
    content: 'Visual guide to Node.js event loop and architecture',
    type: 'presentations',
    topic: 'Backend',
    status: 'approved',
    readTime: '15 min',
    tags: ['nodejs', 'architecture', 'slides']
  },

  {
    id: 'backend-pres-2',
    title: '📊 REST vs GraphQL Comparison',
    content: 'Side-by-side comparison of API paradigms',
    type: 'presentations',
    topic: 'Backend',
    status: 'approved',
    readTime: '12 min',
    tags: ['rest', 'graphql', 'comparison']
  },

  {
    id: 'backend-pres-3',
    title: '📊 Database Relationships Visualized',
    content: 'Understanding one-to-one, one-to-many, many-to-many',
    type: 'presentations',
    topic: 'Backend',
    status: 'approved',
    readTime: '10 min',
    tags: ['database', 'relationships', 'visual']
  },

  {
    id: 'backend-pres-4',
    title: '📊 Authentication Flow Diagrams',
    content: 'Visual guide to JWT, OAuth, and session-based auth',
    type: 'presentations',
    topic: 'Backend',
    status: 'approved',
    readTime: '14 min',
    tags: ['auth', 'security', 'diagrams']
  },

  {
    id: 'backend-pres-5',
    title: '📊 API Scaling Strategies',
    content: 'How to scale from 100 to 1 million users',
    type: 'presentations',
    topic: 'Backend',
    status: 'approved',
    readTime: '18 min',
    tags: ['scaling', 'performance', 'architecture']
  },
]

export default backendResources
