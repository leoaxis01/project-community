/**
 * Dashboard JavaScript for Leoaxis Learning Dashboard
 * Handles resource filtering, search, and theme management
 */

// Resources data
const resources = [
    {
        id: 1,
        title: "AWS EC2 Fundamentals",
        description: "Learn the basics of Amazon Elastic Compute Cloud (EC2) instances and virtual servers.",
        type: "notes",
        icon: "☁️",
        url: "content/aws-ec2-notes.html",
        topic: "AWS"
    },
    {
        id: 2,
        title: "Python Programming Basics",
        description: "Introduction to Python programming language and core concepts.",
        type: "notes",
        icon: "🐍",
        url: "content/python-basics-notes.html",
        topic: "Programming"
    },
    {
        id: 3,
        title: "Database Design Principles",
        description: "Fundamental concepts of database design and normalization.",
        type: "notes",
        icon: "🗄️",
        url: "content/database-design-notes.html",
        topic: "Database"
    },
    {
        id: 4,
        title: "Networking Fundamentals",
        description: "Core networking concepts, protocols, and infrastructure basics.",
        type: "notes",
        icon: "🌐",
        url: "content/networking-fundamentals-notes.html",
        topic: "Networking"
    },
    {
        id: 5,
        title: "AWS S3 Storage Lab",
        description: "Hands-on lab for Amazon Simple Storage Service (S3).",
        type: "labs",
        icon: "🪣",
        url: "content/aws-s3-lab.html",
        topic: "AWS"
    },
    {
        id: 6,
        title: "Python Data Structures Lab",
        description: "Practical exercises with Python lists, dictionaries, and sets.",
        type: "labs",
        icon: "🔧",
        url: "content/python-data-structures-lab.html",
        topic: "Programming"
    },
    {
        id: 7,
        title: "AWS Architecture Presentation",
        description: "Visual guide to AWS cloud architecture patterns and best practices.",
        type: "presentations",
        icon: "🏗️",
        url: "content/aws-architecture-presentation.html",
        topic: "AWS"
    },
    {
        id: 8,
        title: "Programming Quiz",
        description: "Test your programming knowledge with interactive questions.",
        type: "quizzes",
        icon: "❓",
        url: "content/programming-quiz.html",
        topic: "Programming"
    },
    {
        id: 9,
        title: "AWS Comprehensive Quiz",
        description: "Complete assessment of AWS cloud computing knowledge.",
        type: "quizzes",
        icon: "☁️",
        url: "content/aws-comprehensive-quiz.html",
        topic: "AWS"
    },
    {
        id: 10,
        title: "Network Troubleshooting Game",
        description: "Interactive game to practice network troubleshooting skills.",
        type: "games",
        icon: "🎯",
        url: "content/network-troubleshooting-game.html",
        topic: "Networking"
    },
    {
        id: 11,
        title: "JavaScript Essentials",
        description: "Core JavaScript concepts for web development.",
        type: "notes",
        icon: "⚡",
        url: "content/javascript-essentials-notes.html",
        topic: "Programming"
    },
    {
        id: 12,
        title: "SQL Query Lab",
        description: "Hands-on practice with SQL queries and database operations.",
        type: "labs",
        icon: "🔍",
        url: "content/sql-query-lab.html",
        topic: "Database"
    },
    {
        id: 13,
        title: "Web Development Basics",
        description: "Learn HTML, CSS, and JavaScript fundamentals.",
        type: "notes",
        icon: "🌐",
        url: "content/web-development-basics.html",
        topic: "Programming"
    },
    {
        id: 14,
        title: "Docker Lab",
        description: "Container technology and Docker fundamentals.",
        type: "labs",
        icon: "🐳",
        url: "content/docker-lab.html",
        topic: "DevOps"
    },
    {
        id: 15,
        title: "Cloud Security Notes",
        description: "Essential cloud security concepts and best practices.",
        type: "notes",
        icon: "🔒",
        url: "content/cloud-security-notes.html",
        topic: "Security"
    },
    {
        id: 16,
        title: "Machine Learning Basics",
        description: "Introduction to machine learning concepts and algorithms.",
        type: "notes",
        icon: "🤖",
        url: "content/ml-basics-notes.html",
        topic: "AI"
    },
    {
        id: 17,
        title: "DevOps Pipeline Lab",
        description: "Build and deploy applications using CI/CD pipelines.",
        type: "labs",
        icon: "🚀",
        url: "content/devops-pipeline-lab.html",
        topic: "DevOps"
    },
    {
        id: 18,
        title: "Programming Fundamentals",
        description: "Core programming concepts and problem-solving techniques.",
        type: "notes",
        icon: "📝",
        url: "content/programming-fundamentals-notes.html",
        topic: "Programming"
    },
    {
        id: 19,
        title: "Linux Command Line",
        description: "Essential Linux commands and system administration.",
        type: "notes",
        icon: "🐧",
        url: "content/linux-command-line.html",
        topic: "Systems"
    },
    {
        id: 20,
        title: "Cybersecurity Notes",
        description: "Fundamental cybersecurity concepts and practices.",
        type: "notes",
        icon: "🛡️",
        url: "content/cybersecurity-notes.html",
        topic: "Security"
    },
    {
        id: 21,
        title: "AWS Lambda Comprehensive",
        description: "Complete guide to serverless computing with AWS Lambda.",
        type: "notes",
        icon: "⚡",
        url: "content/aws-lambda-comprehensive.html",
        topic: "AWS"
    },
    {
        id: 22,
        title: "AWS Lambda Notes",
        description: "Quick reference for AWS Lambda serverless functions.",
        type: "notes",
        icon: "🔧",
        url: "content/aws-lambda-notes.html",
        topic: "AWS"
    },
    {
        id: 23,
        title: "AWS Architect Game",
        description: "Design cloud architectures in this interactive game.",
        type: "games",
        icon: "🏗️",
        url: "content/aws-architect-game.html",
        topic: "AWS"
    },
    {
        id: 24,
        title: "Coding Game",
        description: "Practice programming skills with interactive challenges.",
        type: "games",
        icon: "🎮",
        url: "content/coding-game.html",
        topic: "Programming"
    },
    {
        id: 25,
        title: "Git Version Control",
        description: "Master Git for version control and collaboration.",
        type: "notes",
        icon: "📚",
        url: "content/git-version-control.html",
        topic: "Development"
    },
    {
        id: 26,
        title: "SDLC - Waterfall Model",
        description: "Traditional software development lifecycle with sequential phases.",
        type: "notes",
        icon: "🔄",
        url: "content/sdlc-waterfall-notes.html",
        topic: "SDLC"
    },
    {
        id: 27,
        title: "Agile Methodology",
        description: "Iterative and incremental approach to software development.",
        type: "notes",
        icon: "🏃",
        url: "content/agile-methodology-notes.html",
        topic: "SDLC"
    },
    {
        id: 28,
        title: "DevOps Fundamentals",
        description: "Culture, practices, and tools for development and operations collaboration.",
        type: "notes",
        icon: "⚙️",
        url: "content/devops-fundamentals-notes.html",
        topic: "DevOps"
    },
    {
        id: 29,
        title: "AI Fundamentals",
        description: "Core AI concepts, neural networks, and intelligent systems.",
        type: "notes",
        icon: "🧠",
        url: "content/ai-fundamentals-notes.html",
        topic: "AI"
    },
    {
        id: 30,
        title: "Agentic AI Systems",
        description: "Advanced AI agents, autonomous systems, and intelligent automation.",
        type: "notes",
        icon: "🤝",
        url: "content/agentic-ai-notes.html",
        topic: "AI"
    },
    {
        id: 31,
        title: "AI Integration & APIs",
        description: "Integrating AI services, APIs, and building AI-powered applications.",
        type: "notes",
        icon: "🔗",
        url: "content/ai-integration-notes.html",
        topic: "AI"
    },
    {
        id: 32,
        title: "AI Development Lab",
        description: "Hands-on AI model training, deployment, and practical applications.",
        type: "labs",
        icon: "🧪",
        url: "content/ai-development-lab.html",
        topic: "AI"
    },
    {
        id: 33,
        title: "AI Challenge Game",
        description: "Interactive challenges to test AI and machine learning knowledge.",
        type: "games",
        icon: "🎯",
        url: "content/ai-challenge-game.html",
        topic: "AI"
    }
];

let currentFilter = 'all';
let currentTopic = 'all';

// Theme Toggle
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    const themeIcon = document.getElementById('themeIcon');
    themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
}

// Filter Resources by Type
function filterResources(type) {
    currentFilter = type;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    displayResources();
}

// Filter Resources by Topic
function filterByTopic(topic) {
    currentTopic = topic;
    
    // Update active button
    document.querySelectorAll('.topic-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    displayResources();
}

// Search Resources
function searchResources() {
    displayResources();
}

// Display Resources
function displayResources() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    let filteredResources = resources;
    
    // Apply type filter
    if (currentFilter !== 'all') {
        filteredResources = filteredResources.filter(resource => resource.type === currentFilter);
    }
    
    // Apply topic filter
    if (currentTopic !== 'all') {
        filteredResources = filteredResources.filter(resource => {
            // Map topics to match our filter categories
            const topicMapping = {
                'AWS': ['AWS'],
                'AI': ['AI', 'Machine Learning'],
                'DevOps': ['DevOps'],
                'Programming': ['Programming'],
                'Database': ['Database'],
                'Security': ['Security'],
                'Networking': ['Networking'],
                'SDLC': ['SDLC']
            };
            
            if (topicMapping[currentTopic]) {
                return topicMapping[currentTopic].includes(resource.topic);
            }
            return resource.topic === currentTopic;
        });
    }
    
    // Apply search filter
    if (searchTerm) {
        filteredResources = filteredResources.filter(resource => 
            resource.title.toLowerCase().includes(searchTerm) ||
            resource.description.toLowerCase().includes(searchTerm) ||
            resource.topic.toLowerCase().includes(searchTerm)
        );
    }
    
    const container = document.getElementById('resourcesContainer');
    
    if (filteredResources.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <h3>No resources found</h3>
                <p>Try adjusting your search or filter criteria.</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filteredResources.map(resource => `
        <div class="resource">
            <div class="resource-header">
                <span class="resource-icon">${resource.icon}</span>
                <span class="resource-type ${resource.type}">${resource.type}</span>
            </div>
            <h3>${resource.title}</h3>
            <p>${resource.description}</p>
            <div class="resource-footer">
                <span class="resource-topic">${resource.topic}</span>
                <a href="${resource.url}" class="resource-link" target="_blank">Open</a>
            </div>
        </div>
    `).join('');
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    displayResources();
    
    // Set initial theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    const themeIcon = document.getElementById('themeIcon');
    themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    
    // Reset filters
    currentFilter = 'all';
    currentTopic = 'all';
});