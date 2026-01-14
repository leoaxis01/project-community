// Comprehensive content for all 16 topics
// Curated from roadmap.sh and open-source communities

export const allTopicsResources = [
  // ========== FRONTEND DEVELOPMENT ==========
  {
    id: 'frontend-1',
    title: '🎨 Frontend Developer Roadmap 2024',
    content: `# Complete Frontend Development Guide

## What is Frontend Development?
Building the visual, interactive part of websites that users see and interact with.

## Core Technologies 🛠️

### 1. HTML (Structure)
- Semantic HTML5
- Forms and validation
- Accessibility (a11y)
- SEO best practices

### 2. CSS (Styling)
- Flexbox & Grid
- Responsive design
- CSS animations
- Preprocessors (Sass, Less)
- Tailwind CSS, Bootstrap

### 3. JavaScript (Interactivity)
- ES6+ features
- DOM manipulation
- Async/Await
- Fetch API
- Event handling

## Modern Frameworks 🚀

### React.js
- Components & Props
- Hooks (useState, useEffect)
- Context API
- React Router
- State management (Redux, Zustand)

### Vue.js
- Vue 3 Composition API
- Vuex for state
- Vue Router
- Nuxt.js for SSR

### Angular
- TypeScript-based
- RxJS for reactive programming
- Angular CLI
- Dependency injection

## Build Tools ⚙️
- Vite (fastest!)
- Webpack
- npm/yarn/pnpm
- Babel

## Version Control
- Git basics
- GitHub/GitLab
- Pull requests
- Branching strategies

## Testing 🧪
- Jest for unit tests
- React Testing Library
- Cypress for E2E
- Playwright

## Performance 📈
- Code splitting
- Lazy loading
- Image optimization
- Lighthouse scores

## Deployment 🚀
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

## Learning Path (12 weeks)
Week 1-2: HTML & CSS
Week 3-4: JavaScript fundamentals
Week 5-6: React basics
Week 7-8: Advanced React
Week 9-10: State management
Week 11: Testing
Week 12: Build a project!

## Resources 📚
- roadmap.sh/frontend
- MDN Web Docs
- React.dev
- FreeCodeCamp
- This platform!`,
    type: 'notes',
    topic: 'Frontend',
    status: 'approved',
    upvotes: 892,
    downvotes: 23,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '15 min',
    tags: ['frontend', 'react', 'roadmap']
  },

  {
    id: 'frontend-2',
    title: '🧪 Build a React Todo App - Complete Lab',
    content: `# React Todo App - Hands-on Lab

## What We're Building
A fully functional todo app with add, delete, edit, and filter features!

## Setup (5 min)
\`\`\`bash
npx create-react-app todo-app
cd todo-app
npm start
\`\`\`

## Step 1: Create Todo Component
\`\`\`jsx
function TodoItem({ todo, onDelete, onToggle }) {
  return (
    <div className="todo-item">
      <input 
        type="checkbox" 
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
      />
      <span style={{ 
        textDecoration: todo.completed ? 'line-through' : 'none' 
      }}>
        {todo.text}
      </span>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </div>
  );
}
\`\`\`

## Step 2: State Management
\`\`\`jsx
function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    setTodos([...todos, {
      id: Date.now(),
      text: input,
      completed: false
    }]);
    setInput('');
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div className="app">
      <h1>My Todos</h1>
      <input 
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Add a todo..."
      />
      <button onClick={addTodo}>Add</button>
      
      {todos.map(todo => (
        <TodoItem 
          key={todo.id}
          todo={todo}
          onDelete={deleteTodo}
          onToggle={toggleTodo}
        />
      ))}
    </div>
  );
}
\`\`\`

## Step 3: Add Filtering
\`\`\`jsx
const [filter, setFilter] = useState('all');

const filteredTodos = todos.filter(todo => {
  if (filter === 'active') return !todo.completed;
  if (filter === 'completed') return todo.completed;
  return true;
});
\`\`\`

## Step 4: Persist with localStorage
\`\`\`jsx
useEffect(() => {
  const saved = localStorage.getItem('todos');
  if (saved) setTodos(JSON.parse(saved));
}, []);

useEffect(() => {
  localStorage.setItem('todos', JSON.stringify(todos));
}, [todos]);
\`\`\`

## Challenges 🚀
1. Add edit functionality
2. Add due dates
3. Add categories/tags
4. Add dark mode
5. Deploy to Vercel!

## What You Learned
- React hooks (useState, useEffect)
- State management
- Event handling
- localStorage
- Component composition`,
    type: 'labs',
    topic: 'Frontend',
    status: 'approved',
    upvotes: 756,
    downvotes: 18,
    created_at: '2024-01-19',
    difficulty: 'beginner',
    readTime: '45 min',
    tags: ['react', 'hands-on', 'project']
  },

  // ========== BACKEND DEVELOPMENT ==========
  {
    id: 'backend-1',
    title: '⚡ Backend Developer Roadmap 2024',
    content: `# Complete Backend Development Guide

## What is Backend Development?
Server-side logic, databases, APIs, and everything users don't see!

## Core Concepts 🎯

### 1. Programming Languages
**Node.js (JavaScript)**
- Express.js framework
- Async/await
- npm ecosystem

**Python**
- Django (full-featured)
- Flask (lightweight)
- FastAPI (modern, fast)

**Java**
- Spring Boot
- Enterprise-grade
- Strong typing

### 2. Databases 🗄️

**SQL (Relational)**
- PostgreSQL (recommended!)
- MySQL
- SQLite

**NoSQL**
- MongoDB (document)
- Redis (cache)
- Cassandra (distributed)

### 3. APIs 🔌

**REST API**
- HTTP methods (GET, POST, PUT, DELETE)
- Status codes
- JSON responses

**GraphQL**
- Single endpoint
- Query exactly what you need
- Real-time with subscriptions

### 4. Authentication 🔐
- JWT tokens
- OAuth 2.0
- Session management
- Password hashing (bcrypt)

### 5. Security 🛡️
- Input validation
- SQL injection prevention
- XSS protection
- CORS
- Rate limiting

## Essential Tools ⚙️

### Version Control
- Git & GitHub
- Branching strategies
- Code reviews

### Testing
- Unit tests (Jest, Pytest)
- Integration tests
- API testing (Postman)

### Deployment
- Docker containers
- CI/CD pipelines
- Cloud platforms (AWS, Azure, GCP)

## Learning Path (16 weeks)

**Weeks 1-4: Fundamentals**
- Choose a language
- Learn syntax & basics
- Build simple CLI apps

**Weeks 5-8: Web Basics**
- HTTP protocol
- REST APIs
- Database basics
- CRUD operations

**Weeks 9-12: Advanced**
- Authentication
- File uploads
- Email sending
- Payment integration

**Weeks 13-16: Production**
- Testing
- Docker
- Deployment
- Monitoring

## Project Ideas 💡
1. Blog API
2. E-commerce backend
3. Chat application
4. Task management API
5. Social media backend

## Resources 📚
- roadmap.sh/backend
- Node.js docs
- Django docs
- PostgreSQL tutorial`,
    type: 'notes',
    topic: 'Backend',
    status: 'approved',
    upvotes: 823,
    downvotes: 21,
    created_at: '2024-01-18',
    difficulty: 'intermediate',
    readTime: '18 min',
    tags: ['backend', 'api', 'database']
  },

  // ========== MOBILE DEVELOPMENT ==========
  {
    id: 'mobile-1',
    title: '📱 Mobile App Development Guide',
    content: `# Mobile Development Roadmap

## Choose Your Path 🛤️

### 1. Native Development
**iOS (Swift)**
- Xcode IDE
- SwiftUI
- UIKit
- App Store deployment

**Android (Kotlin)**
- Android Studio
- Jetpack Compose
- Material Design
- Play Store deployment

### 2. Cross-Platform (Recommended for beginners!)

**React Native**
- Write once, run on iOS & Android
- JavaScript/TypeScript
- Large community
- Expo for easy start

**Flutter**
- Dart language
- Beautiful UI
- Fast performance
- Google-backed

## React Native Quick Start 🚀

### Setup
\`\`\`bash
npx create-expo-app MyApp
cd MyApp
npx expo start
\`\`\`

### Basic App Structure
\`\`\`jsx
import { View, Text, Button } from 'react-native';

export default function App() {
  return (
    <View style={{ flex: 1, justifyContent: 'center' }}>
      <Text>Hello Mobile!</Text>
      <Button title="Click Me" onPress={() => alert('Hi!')} />
    </View>
  );
}
\`\`\`

## Key Concepts 📱

### Navigation
- Stack navigation
- Tab navigation
- Drawer navigation

### State Management
- Context API
- Redux
- Zustand

### Native Features
- Camera
- GPS/Location
- Push notifications
- Biometric auth

### Storage
- AsyncStorage
- SQLite
- Realm

## App Ideas 💡
1. Weather app
2. Todo list
3. Expense tracker
4. Social media clone
5. Food delivery app

## Deployment 🚀
- iOS: TestFlight → App Store
- Android: Internal testing → Play Store

## Resources 📚
- roadmap.sh/react-native
- React Native docs
- Flutter.dev
- Expo documentation`,
    type: 'notes',
    topic: 'Mobile Dev',
    status: 'approved',
    upvotes: 678,
    downvotes: 19,
    created_at: '2024-01-17',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['mobile', 'react-native', 'flutter']
  },

  // ========== BLOCKCHAIN ==========
  {
    id: 'blockchain-1',
    title: '⛓️ Blockchain & Web3 Development',
    content: `# Blockchain Development Guide

## What is Blockchain? 🤔
A decentralized, immutable ledger. Think: Google Docs that no one can delete!

## Core Concepts 🎯

### 1. Blockchain Basics
- Blocks & chains
- Consensus mechanisms
- Mining & validation
- Decentralization

### 2. Cryptocurrencies
- Bitcoin
- Ethereum
- Altcoins
- Wallets

### 3. Smart Contracts
- Self-executing code
- Deployed on blockchain
- Immutable once deployed
- Gas fees

## Ethereum Development 💎

### Solidity Language
\`\`\`solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleStorage {
    uint256 private value;
    
    function setValue(uint256 _value) public {
        value = _value;
    }
    
    function getValue() public view returns (uint256) {
        return value;
    }
}
\`\`\`

### Development Tools
- Hardhat
- Truffle
- Remix IDE
- MetaMask

### Web3 Libraries
- ethers.js
- web3.js
- wagmi

## DApp Development 🌐

### Frontend
\`\`\`javascript
import { ethers } from 'ethers';

// Connect to MetaMask
const provider = new ethers.providers.Web3Provider(window.ethereum);
await provider.send("eth_requestAccounts", []);
const signer = provider.getSigner();

// Interact with contract
const contract = new ethers.Contract(address, abi, signer);
await contract.setValue(42);
\`\`\`

## NFTs 🎨
- ERC-721 standard
- Minting
- Marketplaces
- IPFS storage

## DeFi 💰
- Decentralized exchanges
- Lending protocols
- Yield farming
- Staking

## Learning Path 📚
1. Understand blockchain basics
2. Learn Solidity
3. Build simple contracts
4. Create a DApp
5. Deploy to testnet
6. Launch on mainnet!

## Project Ideas 💡
1. Token creation
2. NFT marketplace
3. Voting system
4. Crowdfunding platform
5. Decentralized social media

## Resources 📖
- roadmap.sh/blockchain
- Ethereum.org
- CryptoZombies
- Solidity docs`,
    type: 'notes',
    topic: 'Blockchain',
    status: 'approved',
    upvotes: 567,
    downvotes: 34,
    created_at: '2024-01-16',
    difficulty: 'advanced',
    readTime: '20 min',
    tags: ['blockchain', 'web3', 'solidity', 'ethereum']
  },

  // ========== DATA SCIENCE ==========
  {
    id: 'datascience-1',
    title: '📊 Data Science Complete Guide',
    content: `# Data Science Roadmap

## What is Data Science? 🔬
Extracting insights from data using statistics, ML, and programming!

## Core Skills 🎯

### 1. Programming
**Python (Primary)**
- NumPy (numerical computing)
- Pandas (data manipulation)
- Matplotlib/Seaborn (visualization)
- Scikit-learn (ML)

**R (Alternative)**
- ggplot2
- dplyr
- tidyr

### 2. Mathematics 📐
- Statistics & Probability
- Linear Algebra
- Calculus
- Hypothesis testing

### 3. Machine Learning
**Supervised Learning**
- Linear/Logistic Regression
- Decision Trees
- Random Forests
- SVM

**Unsupervised Learning**
- K-Means Clustering
- PCA
- Hierarchical Clustering

### 4. Data Visualization 📈
- Matplotlib
- Seaborn
- Plotly
- Tableau/Power BI

### 5. Big Data Tools
- SQL
- Apache Spark
- Hadoop
- NoSQL databases

## Typical Workflow 🔄

1. **Data Collection**
   - APIs
   - Web scraping
   - Databases
   - CSV/Excel files

2. **Data Cleaning**
   - Handle missing values
   - Remove duplicates
   - Fix data types
   - Outlier detection

3. **Exploratory Data Analysis (EDA)**
   - Summary statistics
   - Visualizations
   - Correlation analysis
   - Pattern discovery

4. **Feature Engineering**
   - Create new features
   - Encode categorical variables
   - Scale numerical features
   - Feature selection

5. **Model Building**
   - Train/test split
   - Choose algorithm
   - Train model
   - Hyperparameter tuning

6. **Evaluation**
   - Accuracy, Precision, Recall
   - F1 Score
   - ROC-AUC
   - Cross-validation

7. **Deployment**
   - Flask/FastAPI
   - Docker
   - Cloud platforms

## Python Example 🐍
\`\`\`python
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error

# Load data
df = pd.read_csv('data.csv')

# Prepare features
X = df[['feature1', 'feature2']]
y = df['target']

# Split data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train model
model = LinearRegression()
model.fit(X_train, y_train)

# Predict
predictions = model.predict(X_test)

# Evaluate
mse = mean_squared_error(y_test, predictions)
print(f'MSE: {mse}')
\`\`\`

## Project Ideas 💡
1. House price prediction
2. Customer churn analysis
3. Sentiment analysis
4. Recommendation system
5. Stock price forecasting

## Learning Path (20 weeks)
Weeks 1-4: Python & Statistics
Weeks 5-8: Data manipulation (Pandas)
Weeks 9-12: Machine Learning basics
Weeks 13-16: Advanced ML & Deep Learning
Weeks 17-20: Projects & Portfolio

## Resources 📚
- roadmap.sh/data-analyst
- Kaggle (datasets & competitions)
- DataCamp
- Coursera ML courses`,
    type: 'notes',
    topic: 'Data Science',
    status: 'approved',
    upvotes: 934,
    downvotes: 28,
    created_at: '2024-01-15',
    difficulty: 'intermediate',
    readTime: '16 min',
    tags: ['data-science', 'python', 'ml', 'analytics']
  },

  // ========== UI/UX DESIGN ==========
  {
    id: 'uiux-1',
    title: '🎨 UI/UX Design Fundamentals',
    content: `# UI/UX Design Guide

## What's the Difference? 🤔

**UI (User Interface)**
- Visual design
- Colors, typography, icons
- Buttons, forms, layouts
- How it looks

**UX (User Experience)**
- User research
- Information architecture
- User flows
- How it works

## Design Principles 🎯

### 1. Visual Hierarchy
- Size matters
- Color draws attention
- Whitespace guides eyes
- Contrast creates focus

### 2. Consistency
- Same patterns throughout
- Predictable interactions
- Unified design system
- Brand guidelines

### 3. Accessibility (a11y)
- Color contrast (WCAG)
- Keyboard navigation
- Screen reader support
- Alt text for images

### 4. Mobile-First
- Design for small screens
- Touch-friendly targets
- Responsive layouts
- Progressive enhancement

## Design Process 🔄

1. **Research**
   - User interviews
   - Competitor analysis
   - User personas
   - Journey mapping

2. **Wireframing**
   - Low-fidelity sketches
   - Layout structure
   - Content hierarchy
   - User flows

3. **Prototyping**
   - Interactive mockups
   - Clickable designs
   - User testing
   - Iterate based on feedback

4. **Visual Design**
   - Color palette
   - Typography
   - Icons & imagery
   - Design system

5. **Handoff**
   - Design specs
   - Assets export
   - Developer collaboration
   - QA testing

## Essential Tools 🛠️

### Design Tools
**Figma** (Recommended!)
- Browser-based
- Real-time collaboration
- Free tier available
- Plugins ecosystem

**Adobe XD**
- Adobe ecosystem
- Powerful features
- Voice prototyping

**Sketch**
- Mac only
- Industry standard
- Plugin library

### Prototyping
- Figma
- InVision
- Framer
- Principle

### Handoff
- Zeplin
- Figma Dev Mode
- Avocode

## Color Theory 🎨
- Primary, Secondary, Tertiary
- Complementary colors
- Analogous colors
- Color psychology
- 60-30-10 rule

## Typography 📝
- Font pairing
- Hierarchy (H1, H2, body)
- Line height & spacing
- Readability
- Web-safe fonts

## Design Systems 🏗️
- Component library
- Style guide
- Design tokens
- Documentation
- Examples: Material Design, Apple HIG

## Project Ideas 💡
1. Mobile app redesign
2. E-commerce website
3. Dashboard design
4. Landing page
5. Design system creation

## Learning Path (12 weeks)
Weeks 1-3: Design principles
Weeks 4-6: Figma mastery
Weeks 7-9: UX research & testing
Weeks 10-12: Portfolio projects

## Resources 📚
- roadmap.sh/ux-design
- Figma tutorials
- Nielsen Norman Group
- Dribbble (inspiration)
- Behance (portfolios)`,
    type: 'notes',
    topic: 'UI/UX Design',
    status: 'approved',
    upvotes: 712,
    downvotes: 22,
    created_at: '2024-01-14',
    difficulty: 'beginner',
    readTime: '14 min',
    tags: ['design', 'ui', 'ux', 'figma']
  },

  // ========== SYSTEM DESIGN ==========
  {
    id: 'system-design-1',
    title: '🏗️ System Design Interview Prep',
    content: `# System Design Mastery

## What is System Design? 🤔
Designing scalable, reliable systems that handle millions of users!

## Key Concepts 🎯

### 1. Scalability
**Vertical Scaling (Scale Up)**
- Add more CPU/RAM
- Limited by hardware
- Easier to implement

**Horizontal Scaling (Scale Out)**
- Add more servers
- Unlimited scaling
- Requires load balancing

### 2. Load Balancing ⚖️
- Distribute traffic
- Round-robin
- Least connections
- IP hash
- Tools: Nginx, HAProxy, AWS ELB

### 3. Caching 🚀
**Levels**
- Browser cache
- CDN (CloudFlare, CloudFront)
- Application cache (Redis, Memcached)
- Database cache

**Strategies**
- Cache-aside
- Write-through
- Write-back
- Refresh-ahead

### 4. Databases 🗄️

**SQL vs NoSQL**
- SQL: ACID, relations, complex queries
- NoSQL: Scalability, flexibility, speed

**Sharding**
- Horizontal partitioning
- Distribute data across servers
- Shard key selection

**Replication**
- Master-slave
- Master-master
- Read replicas

### 5. Message Queues 📬
- Asynchronous processing
- Decouple services
- Tools: RabbitMQ, Kafka, SQS

### 6. Microservices 🔧
- Small, independent services
- API Gateway
- Service discovery
- Circuit breakers

## CAP Theorem 🔺
Pick 2 of 3:
- **C**onsistency
- **A**vailability
- **P**artition Tolerance

## Design Patterns 🎨

### 1. API Gateway
- Single entry point
- Authentication
- Rate limiting
- Request routing

### 2. Circuit Breaker
- Prevent cascade failures
- Fallback mechanisms
- Health checks

### 3. CQRS
- Command Query Responsibility Segregation
- Separate read/write models
- Optimize independently

## Common Interview Questions 💼

### Design Twitter
**Requirements**
- Post tweets
- Follow users
- Timeline feed
- Trending topics

**Components**
- Load balancer
- API servers
- Tweet service
- Timeline service
- Redis cache
- PostgreSQL + Cassandra
- CDN for media

### Design URL Shortener
**Requirements**
- Shorten URLs
- Redirect to original
- Analytics

**Components**
- Hash function (Base62)
- Key-value store (Redis)
- Database (PostgreSQL)
- Cache layer

### Design Netflix
**Requirements**
- Video streaming
- Recommendations
- User profiles

**Components**
- CDN (global distribution)
- Encoding service
- Recommendation engine
- User service
- S3 for storage

## Estimation 📊

**Back-of-envelope calculations**
- QPS (Queries Per Second)
- Storage requirements
- Bandwidth needs
- Memory usage

**Example: Twitter**
- 300M users
- 50M daily active
- 200M tweets/day
- Average tweet: 140 chars
- Storage: 200M * 140 bytes = 28GB/day

## Best Practices ✅
1. Start with requirements
2. Estimate scale
3. Define APIs
4. Draw high-level design
5. Deep dive into components
6. Identify bottlenecks
7. Discuss trade-offs

## Resources 📚
- roadmap.sh/system-design
- System Design Primer (GitHub)
- Designing Data-Intensive Applications
- Grokking System Design Interview`,
    type: 'notes',
    topic: 'System Design',
    status: 'approved',
    upvotes: 1245,
    downvotes: 42,
    created_at: '2024-01-13',
    difficulty: 'advanced',
    readTime: '25 min',
    tags: ['system-design', 'scalability', 'architecture', 'interview']
  },

  // ========== DSA (Data Structures & Algorithms) ==========
  {
    id: 'dsa-1',
    title: '🧮 DSA Complete Roadmap',
    content: `# Data Structures & Algorithms

## Why DSA? 🤔
- Crack coding interviews (FAANG)
- Write efficient code
- Solve complex problems
- Think algorithmically

## Data Structures 📦

### 1. Arrays
- Fixed size
- O(1) access
- O(n) search
- Common operations

### 2. Linked Lists
- Dynamic size
- O(1) insertion/deletion
- O(n) access
- Types: Singly, Doubly, Circular

### 3. Stacks
- LIFO (Last In First Out)
- Push, Pop, Peek
- Use cases: Undo, Browser history

### 4. Queues
- FIFO (First In First Out)
- Enqueue, Dequeue
- Use cases: Task scheduling

### 5. Trees
**Binary Tree**
- Each node has ≤2 children
- Traversals: Inorder, Preorder, Postorder

**Binary Search Tree (BST)**
- Left < Root < Right
- O(log n) operations

**Balanced Trees**
- AVL Tree
- Red-Black Tree

### 6. Graphs
- Vertices & Edges
- Directed vs Undirected
- Weighted vs Unweighted
- Representations: Adjacency Matrix, List

### 7. Hash Tables
- Key-value pairs
- O(1) average operations
- Hash functions
- Collision handling

### 8. Heaps
- Min Heap / Max Heap
- Priority Queue
- O(log n) operations

## Algorithms 🧠

### 1. Sorting
**O(n²)**
- Bubble Sort
- Selection Sort
- Insertion Sort

**O(n log n)**
- Merge Sort
- Quick Sort
- Heap Sort

### 2. Searching
- Linear Search: O(n)
- Binary Search: O(log n)
- DFS (Depth-First Search)
- BFS (Breadth-First Search)

### 3. Dynamic Programming
- Memoization
- Tabulation
- Common problems:
  - Fibonacci
  - Knapsack
  - Longest Common Subsequence

### 4. Greedy Algorithms
- Make locally optimal choices
- Examples:
  - Activity Selection
  - Huffman Coding
  - Dijkstra's Algorithm

### 5. Divide & Conquer
- Break into subproblems
- Solve recursively
- Combine solutions
- Examples: Merge Sort, Quick Sort

## Time Complexity ⏱️

**Big O Notation**
- O(1): Constant
- O(log n): Logarithmic
- O(n): Linear
- O(n log n): Linearithmic
- O(n²): Quadratic
- O(2ⁿ): Exponential

## Practice Strategy 📝

### Beginner (Weeks 1-4)
- Arrays & Strings
- Basic loops
- Simple problems

### Intermediate (Weeks 5-12)
- Linked Lists
- Stacks & Queues
- Trees & Graphs
- Sorting algorithms

### Advanced (Weeks 13-20)
- Dynamic Programming
- Graph algorithms
- Advanced trees
- System design

## LeetCode Pattern 🎯

**Easy (50 problems)**
- Two pointers
- Sliding window
- Hash maps

**Medium (100 problems)**
- Binary search
- DFS/BFS
- Dynamic programming

**Hard (50 problems)**
- Advanced DP
- Graph algorithms
- Complex problems

## Interview Tips 💡
1. Clarify requirements
2. Think out loud
3. Start with brute force
4. Optimize step by step
5. Test with examples
6. Analyze complexity

## Resources 📚
- roadmap.sh/datastructures-and-algorithms
- LeetCode
- HackerRank
- AlgoExpert
- Cracking the Coding Interview`,
    type: 'notes',
    topic: 'DSA',
    status: 'approved',
    upvotes: 1567,
    downvotes: 38,
    created_at: '2024-01-12',
    difficulty: 'intermediate',
    readTime: '22 min',
    tags: ['dsa', 'algorithms', 'interview', 'leetcode']
  },
]

export default allTopicsResources

