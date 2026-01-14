// Frontend Development - Complete Resource Collection
// 30+ resources covering all aspects

export const frontendResources = [
  // ========== NOTES (6) ==========
  {
    id: 'frontend-note-1',
    title: '🎨 HTML5 Fundamentals - Building Blocks of Web',
    content: `# HTML5 Complete Guide

## What is HTML? 🤔
HTML (HyperText Markup Language) is the skeleton of every website. It defines structure and content.

## Basic Structure
\`\`\`html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Page</title>
</head>
<body>
    <h1>Hello World!</h1>
    <p>This is my first webpage.</p>
</body>
</html>
\`\`\`

## Essential Tags 📝

### Text Elements
- \`<h1>\` to \`<h6>\`: Headings
- \`<p>\`: Paragraphs
- \`<span>\`: Inline text
- \`<strong>\`: Bold (important)
- \`<em>\`: Italic (emphasis)

### Lists
\`\`\`html
<!-- Unordered List -->
<ul>
    <li>Item 1</li>
    <li>Item 2</li>
</ul>

<!-- Ordered List -->
<ol>
    <li>First</li>
    <li>Second</li>
</ol>
\`\`\`

### Links & Images
\`\`\`html
<a href="https://example.com">Click me!</a>
<img src="image.jpg" alt="Description">
\`\`\`

### Forms
\`\`\`html
<form action="/submit" method="POST">
    <input type="text" name="username" placeholder="Username">
    <input type="email" name="email" placeholder="Email">
    <input type="password" name="password">
    <button type="submit">Submit</button>
</form>
\`\`\`

## Semantic HTML5 🎯
\`\`\`html
<header>Site header</header>
<nav>Navigation menu</nav>
<main>
    <article>Blog post</article>
    <aside>Sidebar</aside>
</main>
<footer>Site footer</footer>
\`\`\`

## Best Practices ✅
1. Use semantic tags
2. Add alt text to images
3. Proper heading hierarchy
4. Valid HTML (use validator)
5. Accessibility (ARIA labels)

## Common Mistakes ❌
- Missing closing tags
- Nested tags incorrectly
- Using deprecated tags
- No alt text on images

## Practice Exercise 💪
Create a personal portfolio page with:
- Header with your name
- Navigation menu
- About section
- Projects section
- Contact form
- Footer

## Resources 📚
- MDN Web Docs
- W3Schools
- HTML5 Validator`,
    type: 'notes',
    topic: 'Frontend',
    status: 'approved',
    upvotes: 456,
    downvotes: 12,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['html', 'basics', 'beginner']
  },

  {
    id: 'frontend-note-2',
    title: '🎨 CSS3 Mastery - Styling Your Web',
    content: `# CSS3 Complete Guide

## What is CSS? 💅
CSS (Cascading Style Sheets) makes websites beautiful. It controls colors, layouts, fonts, and animations.

## Three Ways to Add CSS

### 1. Inline (Not recommended)
\`\`\`html
<p style="color: blue;">Blue text</p>
\`\`\`

### 2. Internal
\`\`\`html
<style>
    p { color: blue; }
</style>
\`\`\`

### 3. External (Best practice)
\`\`\`html
<link rel="stylesheet" href="styles.css">
\`\`\`

## Selectors 🎯
\`\`\`css
/* Element */
p { color: blue; }

/* Class */
.highlight { background: yellow; }

/* ID */
#header { font-size: 24px; }

/* Descendant */
div p { margin: 10px; }

/* Child */
div > p { padding: 5px; }

/* Pseudo-class */
a:hover { color: red; }
\`\`\`

## Box Model 📦
\`\`\`css
.box {
    width: 300px;
    padding: 20px;
    border: 2px solid black;
    margin: 10px;
}
\`\`\`

## Flexbox Layout 🔲
\`\`\`css
.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
}
\`\`\`

## Grid Layout 📐
\`\`\`css
.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}
\`\`\`

## Responsive Design 📱
\`\`\`css
/* Mobile First */
.container { width: 100%; }

/* Tablet */
@media (min-width: 768px) {
    .container { width: 750px; }
}

/* Desktop */
@media (min-width: 1024px) {
    .container { width: 1000px; }
}
\`\`\`

## Animations ✨
\`\`\`css
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

.element {
    animation: fadeIn 1s ease-in;
}
\`\`\`

## Modern CSS Features 🚀
- CSS Variables
- CSS Grid
- Flexbox
- Transitions
- Transforms
- Filters

## Practice Project 💪
Style a landing page with:
- Hero section
- Feature cards
- Responsive navigation
- Smooth animations
- Mobile-friendly design`,
    type: 'notes',
    topic: 'Frontend',
    status: 'approved',
    upvotes: 523,
    downvotes: 15,
    created_at: '2024-01-19',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['css', 'styling', 'responsive']
  },

  {
    id: 'frontend-note-3',
    title: '⚡ JavaScript ES6+ - Modern JavaScript',
    content: `# Modern JavaScript Guide

## Variables 📦
\`\`\`javascript
// Old way (avoid)
var x = 10;

// Modern way
let count = 0;        // Can change
const PI = 3.14;      // Cannot change
\`\`\`

## Arrow Functions 🎯
\`\`\`javascript
// Old
function add(a, b) {
    return a + b;
}

// New
const add = (a, b) => a + b;
\`\`\`

## Template Literals 📝
\`\`\`javascript
const name = "John";
const age = 25;
console.log(\`My name is \${name} and I'm \${age} years old\`);
\`\`\`

## Destructuring 🎁
\`\`\`javascript
// Array
const [first, second] = [1, 2, 3];

// Object
const { name, age } = { name: "John", age: 25 };
\`\`\`

## Spread Operator ...
\`\`\`javascript
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5];  // [1,2,3,4,5]

const obj1 = { a: 1, b: 2 };
const obj2 = { ...obj1, c: 3 };  // {a:1, b:2, c:3}
\`\`\`

## Async/Await 🔄
\`\`\`javascript
// Old way (callbacks)
fetch(url)
    .then(res => res.json())
    .then(data => console.log(data));

// Modern way
async function getData() {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
}
\`\`\`

## Array Methods 🔧
\`\`\`javascript
const numbers = [1, 2, 3, 4, 5];

// Map
const doubled = numbers.map(n => n * 2);

// Filter
const evens = numbers.filter(n => n % 2 === 0);

// Reduce
const sum = numbers.reduce((acc, n) => acc + n, 0);

// Find
const found = numbers.find(n => n > 3);
\`\`\`

## Modules 📦
\`\`\`javascript
// export
export const add = (a, b) => a + b;
export default function multiply(a, b) {
    return a * b;
}

// import
import multiply, { add } from './math.js';
\`\`\`

## Practice Challenges 💪
1. Convert callback code to async/await
2. Use array methods instead of loops
3. Destructure function parameters
4. Create reusable modules`,
    type: 'notes',
    topic: 'Frontend',
    status: 'approved',
    upvotes: 678,
    downvotes: 18,
    created_at: '2024-01-18',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['javascript', 'es6', 'modern']
  },

  {
    id: 'frontend-note-4',
    title: '⚛️ React Fundamentals - Component-Based UI',
    content: `# React.js Complete Guide

## What is React? ⚛️
A JavaScript library for building user interfaces using components.

## Components 🧩
\`\`\`jsx
// Function Component (Modern)
function Welcome({ name }) {
    return <h1>Hello, {name}!</h1>;
}

// Usage
<Welcome name="John" />
\`\`\`

## JSX Syntax 📝
\`\`\`jsx
const element = (
    <div className="container">
        <h1>Title</h1>
        <p>Paragraph</p>
    </div>
);
\`\`\`

## State with useState 🔄
\`\`\`jsx
import { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}
\`\`\`

## Effects with useEffect 🎯
\`\`\`jsx
import { useEffect } from 'react';

function DataFetcher() {
    const [data, setData] = useState(null);
    
    useEffect(() => {
        fetch('/api/data')
            .then(res => res.json())
            .then(setData);
    }, []); // Empty array = run once
    
    return <div>{data?.title}</div>;
}
\`\`\`

## Props 📦
\`\`\`jsx
function Button({ text, onClick, color }) {
    return (
        <button 
            onClick={onClick}
            style={{ backgroundColor: color }}
        >
            {text}
        </button>
    );
}

// Usage
<Button 
    text="Click me" 
    onClick={() => alert('Clicked!')}
    color="blue"
/>
\`\`\`

## Lists & Keys 📋
\`\`\`jsx
function TodoList({ todos }) {
    return (
        <ul>
            {todos.map(todo => (
                <li key={todo.id}>{todo.text}</li>
            ))}
        </ul>
    );
}
\`\`\`

## Conditional Rendering 🔀
\`\`\`jsx
function Greeting({ isLoggedIn }) {
    return (
        <div>
            {isLoggedIn ? (
                <h1>Welcome back!</h1>
            ) : (
                <h1>Please sign in</h1>
            )}
        </div>
    );
}
\`\`\`

## Forms 📝
\`\`\`jsx
function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ email, password });
    };
    
    return (
        <form onSubmit={handleSubmit}>
            <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Login</button>
        </form>
    );
}
\`\`\`

## Project Ideas 💡
1. Todo App
2. Weather Dashboard
3. Recipe Finder
4. Movie Search
5. E-commerce Cart`,
    type: 'notes',
    topic: 'Frontend',
    status: 'approved',
    upvotes: 892,
    downvotes: 23,
    created_at: '2024-01-17',
    difficulty: 'intermediate',
    readTime: '18 min',
    tags: ['react', 'components', 'hooks']
  },

  {
    id: 'frontend-note-5',
    title: '🎨 Tailwind CSS - Utility-First Styling',
    content: `# Tailwind CSS Guide

## What is Tailwind? 🌊
A utility-first CSS framework. Style directly in HTML with classes!

## Setup ⚙️
\`\`\`bash
npm install -D tailwindcss
npx tailwindcss init
\`\`\`

## Basic Usage 🎯
\`\`\`html
<!-- Traditional CSS -->
<div class="container">
    <h1 class="title">Hello</h1>
</div>

<!-- Tailwind -->
<div class="max-w-7xl mx-auto px-4">
    <h1 class="text-4xl font-bold text-blue-600">Hello</h1>
</div>
\`\`\`

## Common Classes 📝

### Spacing
\`\`\`html
<div class="p-4">Padding 1rem</div>
<div class="m-8">Margin 2rem</div>
<div class="px-6 py-3">Padding X & Y</div>
\`\`\`

### Colors
\`\`\`html
<div class="bg-blue-500 text-white">Blue background</div>
<div class="bg-gradient-to-r from-purple-400 to-pink-600">
    Gradient
</div>
\`\`\`

### Typography
\`\`\`html
<h1 class="text-4xl font-bold">Large Bold</h1>
<p class="text-sm text-gray-600">Small Gray</p>
\`\`\`

### Flexbox
\`\`\`html
<div class="flex items-center justify-between">
    <div>Left</div>
    <div>Right</div>
</div>
\`\`\`

### Grid
\`\`\`html
<div class="grid grid-cols-3 gap-4">
    <div>1</div>
    <div>2</div>
    <div>3</div>
</div>
\`\`\`

### Responsive
\`\`\`html
<div class="text-sm md:text-base lg:text-lg">
    Responsive text
</div>
\`\`\`

### Hover & States
\`\`\`html
<button class="bg-blue-500 hover:bg-blue-700 active:bg-blue-900">
    Click me
</button>
\`\`\`

## Custom Configuration 🛠️
\`\`\`javascript
// tailwind.config.js
module.exports = {
    theme: {
        extend: {
            colors: {
                'brand': '#FF6B6B',
            }
        }
    }
}
\`\`\`

## Practice Project 💪
Build a landing page with:
- Hero section with gradient
- Feature cards in grid
- Responsive navigation
- Hover effects
- Mobile menu`,
    type: 'notes',
    topic: 'Frontend',
    status: 'approved',
    upvotes: 734,
    downvotes: 19,
    created_at: '2024-01-16',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['tailwind', 'css', 'utility']
  },

  {
    id: 'frontend-note-6',
    title: '🚀 React Router - Navigation & Routing',
    content: `# React Router Complete Guide

## Installation 📦
\`\`\`bash
npm install react-router-dom
\`\`\`

## Basic Setup 🎯
\`\`\`jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </BrowserRouter>
    );
}
\`\`\`

## Navigation 🧭
\`\`\`jsx
import { Link, NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <nav>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            
            {/* NavLink adds 'active' class */}
            <NavLink 
                to="/contact"
                className={({ isActive }) => 
                    isActive ? 'active' : ''
                }
            >
                Contact
            </NavLink>
        </nav>
    );
}
\`\`\`

## Dynamic Routes 🔄
\`\`\`jsx
// Route definition
<Route path="/users/:id" element={<UserProfile />} />

// Component
import { useParams } from 'react-router-dom';

function UserProfile() {
    const { id } = useParams();
    return <div>User ID: {id}</div>;
}
\`\`\`

## Nested Routes 🏗️
\`\`\`jsx
<Route path="/dashboard" element={<Dashboard />}>
    <Route path="profile" element={<Profile />} />
    <Route path="settings" element={<Settings />} />
</Route>

// Dashboard component
import { Outlet } from 'react-router-dom';

function Dashboard() {
    return (
        <div>
            <h1>Dashboard</h1>
            <Outlet /> {/* Child routes render here */}
        </div>
    );
}
\`\`\`

## Programmatic Navigation 🎮
\`\`\`jsx
import { useNavigate } from 'react-router-dom';

function LoginForm() {
    const navigate = useNavigate();
    
    const handleLogin = () => {
        // After successful login
        navigate('/dashboard');
    };
    
    return <button onClick={handleLogin}>Login</button>;
}
\`\`\`

## Protected Routes 🔒
\`\`\`jsx
function ProtectedRoute({ children }) {
    const isAuthenticated = checkAuth();
    
    if (!isAuthenticated) {
        return <Navigate to="/login" />;
    }
    
    return children;
}

// Usage
<Route 
    path="/dashboard" 
    element={
        <ProtectedRoute>
            <Dashboard />
        </ProtectedRoute>
    } 
/>
\`\`\`

## 404 Page 🚫
\`\`\`jsx
<Routes>
    <Route path="/" element={<Home />} />
    <Route path="*" element={<NotFound />} />
</Routes>
\`\`\`

## Practice Project 💪
Build a multi-page app with:
- Home, About, Contact pages
- User profile with dynamic routes
- Protected dashboard
- 404 page
- Nested routes for settings`,
    type: 'notes',
    topic: 'Frontend',
    status: 'approved',
    upvotes: 612,
    downvotes: 16,
    created_at: '2024-01-15',
    difficulty: 'intermediate',
    readTime: '14 min',
    tags: ['react-router', 'navigation', 'spa']
  },
]

export default frontendResources
