// Sample resources data for development/demo purposes
// This will be replaced by actual database content once Supabase is configured

export const sampleResources = [
  // Cloud/AWS Resources
  {
    id: '1',
    title: 'AWS Cloud Practitioner Essentials',
    content: 'Complete guide to AWS fundamentals covering EC2, S3, RDS, Lambda, IAM, and VPC. Learn cloud computing basics, deployment models, and AWS global infrastructure. Perfect for beginners starting their cloud journey.',
    type: 'notes',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 145,
    downvotes: 8,
    created_at: '2024-01-10'
  },
  {
    id: '2',
    title: 'Building Serverless Applications with AWS Lambda',
    content: 'Hands-on lab for creating serverless functions using AWS Lambda. Covers function creation, API Gateway integration, DynamoDB connections, and deployment using SAM. Includes real-world examples.',
    type: 'labs',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 98,
    downvotes: 5,
    created_at: '2024-01-12'
  },
  {
    id: '3',
    title: 'AWS Solutions Architect Study Guide',
    content: 'Comprehensive preparation material for AWS Solutions Architect certification. Covers architecture patterns, high availability, disaster recovery, cost optimization, and security best practices.',
    type: 'presentations',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 203,
    downvotes: 12,
    created_at: '2024-01-08'
  },

  // AI & ML Resources
  {
    id: '4',
    title: 'Machine Learning Fundamentals',
    content: 'Introduction to ML concepts: supervised vs unsupervised learning, regression, classification, clustering. Covers popular algorithms like Linear Regression, Decision Trees, K-Means, and Neural Networks basics.',
    type: 'notes',
    topic: 'AI & ML',
    status: 'approved',
    upvotes: 267,
    downvotes: 15,
    created_at: '2024-01-05'
  },
  {
    id: '5',
    title: 'Python for Data Science - Hands-on Lab',
    content: 'Practical lab using NumPy, Pandas, Matplotlib, and Scikit-learn. Build predictive models, perform data analysis, create visualizations, and deploy ML models. Includes Jupyter notebooks.',
    type: 'labs',
    topic: 'AI & ML',
    status: 'approved',
    upvotes: 189,
    downvotes: 9,
    created_at: '2024-01-15'
  },
  {
    id: '6',
    title: 'Deep Learning with Neural Networks',
    content: 'Advanced presentation on neural network architectures, backpropagation, activation functions, CNNs for image recognition, RNNs for sequence data, and transfer learning techniques.',
    type: 'presentations',
    topic: 'AI & ML',
    status: 'approved',
    upvotes: 156,
    downvotes: 18,
    created_at: '2024-01-03'
  },

  // DevOps Resources
  {
    id: '7',
    title: 'DevOps Principles and Best Practices',
    content: 'Complete guide to DevOps culture, CI/CD pipelines, infrastructure as code, automation, monitoring, and collaboration. Learn about Jenkins, GitLab CI, GitHub Actions, and deployment strategies.',
    type: 'notes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 178,
    downvotes: 11,
    created_at: '2024-01-14'
  },
  {
    id: '8',
    title: 'Docker Containerization Workshop',
    content: 'Hands-on lab covering Docker fundamentals, Dockerfile creation, container management, Docker Compose for multi-container apps, networking, volumes, and best practices for production.',
    type: 'labs',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 234,
    downvotes: 13,
    created_at: '2024-01-11'
  },
  {
    id: '9',
    title: 'Kubernetes Deployment and Orchestration',
    content: 'Comprehensive guide to Kubernetes architecture, pods, services, deployments, scaling, rolling updates, ConfigMaps, Secrets, and production-ready cluster management.',
    type: 'presentations',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 167,
    downvotes: 14,
    created_at: '2024-01-09'
  },

  // Programming Resources
  {
    id: '10',
    title: 'Modern JavaScript ES6+ Complete Guide',
    content: 'Master modern JavaScript features: arrow functions, destructuring, spread/rest operators, promises, async/await, modules, classes, template literals, and functional programming concepts.',
    type: 'notes',
    topic: 'Programming',
    status: 'approved',
    upvotes: 312,
    downvotes: 16,
    created_at: '2024-01-13'
  },
  {
    id: '11',
    title: 'React Hooks Deep Dive Lab',
    content: 'Comprehensive lab on React Hooks: useState, useEffect, useContext, useReducer, useMemo, useCallback, and custom hooks. Build real-world applications with modern React patterns.',
    type: 'labs',
    topic: 'Programming',
    status: 'approved',
    upvotes: 289,
    downvotes: 12,
    created_at: '2024-01-07'
  },
  {
    id: '12',
    title: 'Python Programming from Basics to Advanced',
    content: 'Complete Python guide covering syntax, data structures, OOP, file handling, decorators, generators, context managers, and popular libraries like requests, pandas, and flask.',
    type: 'notes',
    topic: 'Programming',
    status: 'approved',
    upvotes: 345,
    downvotes: 19,
    created_at: '2024-01-06'
  },

  // Database Resources
  {
    id: '13',
    title: 'SQL Database Design and Optimization',
    content: 'Learn database design principles, normalization (1NF to 3NF), indexing strategies, query optimization, joins, subqueries, transactions, and ACID properties. Includes PostgreSQL and MySQL examples.',
    type: 'notes',
    topic: 'Database',
    status: 'approved',
    upvotes: 198,
    downvotes: 10,
    created_at: '2024-01-04'
  },
  {
    id: '14',
    title: 'MongoDB NoSQL Database Lab',
    content: 'Hands-on MongoDB lab covering document modeling, CRUD operations, aggregation pipeline, indexing, replication, sharding, and integration with Node.js applications.',
    type: 'labs',
    topic: 'Database',
    status: 'approved',
    upvotes: 167,
    downvotes: 14,
    created_at: '2024-01-16'
  },

  // Security Resources
  {
    id: '15',
    title: 'Web Application Security Essentials',
    content: 'Comprehensive guide to web security: OWASP Top 10, SQL injection, XSS, CSRF, authentication, authorization, encryption, HTTPS, secure coding practices, and security testing.',
    type: 'notes',
    topic: 'Security',
    status: 'approved',
    upvotes: 223,
    downvotes: 11,
    created_at: '2024-01-02'
  },
  {
    id: '16',
    title: 'Ethical Hacking and Penetration Testing Lab',
    content: 'Hands-on security lab covering reconnaissance, vulnerability scanning, exploitation techniques, privilege escalation, and reporting. Learn to think like an attacker to defend better.',
    type: 'labs',
    topic: 'Security',
    status: 'approved',
    upvotes: 189,
    downvotes: 16,
    created_at: '2024-01-17'
  },

  // Networking Resources
  {
    id: '17',
    title: 'Computer Networks Fundamentals',
    content: 'Complete networking guide covering OSI model, TCP/IP, routing, switching, subnetting, DNS, DHCP, NAT, firewalls, and network troubleshooting. Essential for any tech professional.',
    type: 'notes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 176,
    downvotes: 9,
    created_at: '2024-01-01'
  },

  // SDLC Resources
  {
    id: '18',
    title: 'Agile and Scrum Methodology Guide',
    content: 'Master Agile principles, Scrum framework, sprint planning, daily standups, retrospectives, user stories, story points, velocity, and team collaboration in modern software development.',
    type: 'presentations',
    topic: 'SDLC',
    status: 'approved',
    upvotes: 154,
    downvotes: 8,
    created_at: '2024-01-18'
  },
  {
    id: '19',
    title: 'Software Testing and Quality Assurance',
    content: 'Comprehensive testing guide: unit testing, integration testing, E2E testing, TDD, BDD, test automation with Jest, Cypress, Selenium, and CI/CD integration.',
    type: 'notes',
    topic: 'SDLC',
    status: 'approved',
    upvotes: 142,
    downvotes: 7,
    created_at: '2024-01-19'
  },

  // Additional Programming Resources
  {
    id: '20',
    title: 'Data Structures and Algorithms Masterclass',
    content: 'Essential DSA concepts: arrays, linked lists, stacks, queues, trees, graphs, sorting, searching, dynamic programming, greedy algorithms, and complexity analysis with code examples.',
    type: 'notes',
    topic: 'Programming',
    status: 'approved',
    upvotes: 456,
    downvotes: 21,
    created_at: '2024-01-20'
  }
]

export const sampleProjects = [
  {
    id: '1',
    title: 'E-Commerce Platform with Payment Integration',
    description: 'Full-stack e-commerce application with user authentication, product catalog, shopping cart, Stripe payment integration, order management, and admin dashboard.',
    tech_stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Redux', 'JWT'],
    difficulty: 'advanced',
    github_url: 'https://github.com',
    status: 'approved'
  },
  {
    id: '2',
    title: 'Real-Time Weather Dashboard',
    description: 'Weather application using OpenWeather API with location search, current weather, 5-day forecast, weather maps, and favorite locations. Responsive design with beautiful UI.',
    tech_stack: ['React', 'TypeScript', 'Tailwind CSS', 'OpenWeather API', 'Chart.js'],
    difficulty: 'beginner',
    github_url: 'https://github.com',
    status: 'approved'
  },
  {
    id: '3',
    title: 'Task Management System with Real-time Updates',
    description: 'Collaborative task tracker with drag-and-drop interface, real-time updates using WebSockets, team collaboration, progress tracking, and notifications.',
    tech_stack: ['Vue.js', 'Firebase', 'TypeScript', 'Vuex', 'Socket.io'],
    difficulty: 'intermediate',
    github_url: 'https://github.com',
    status: 'approved'
  },
  {
    id: '4',
    title: 'Social Media Analytics Dashboard',
    description: 'Analytics dashboard for social media metrics with data visualization, user engagement tracking, report generation, and export functionality.',
    tech_stack: ['React', 'D3.js', 'Node.js', 'PostgreSQL', 'Chart.js', 'Express'],
    difficulty: 'intermediate',
    github_url: 'https://github.com',
    status: 'approved'
  },
  {
    id: '5',
    title: 'Blog Platform with CMS',
    description: 'Full-featured blogging platform with content management system, markdown editor, SEO optimization, comment system, and user profiles.',
    tech_stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'TailwindCSS', 'MDX'],
    difficulty: 'advanced',
    github_url: 'https://github.com',
    status: 'approved'
  }
]

export const samplePracticeProblems = [
  {
    id: '1',
    title: 'Two Sum',
    description: 'Given an array of integers nums and an integer target, return indices of the two numbers that add up to target. You may assume each input has exactly one solution.',
    difficulty: 'easy',
    category: 'Arrays',
    status: 'approved'
  },
  {
    id: '2',
    title: 'Binary Tree Level Order Traversal',
    description: 'Given the root of a binary tree, return the level order traversal of its nodes values (i.e., from left to right, level by level).',
    difficulty: 'medium',
    category: 'Trees',
    status: 'approved'
  },
  {
    id: '3',
    title: 'Longest Palindromic Substring',
    description: 'Given a string s, return the longest palindromic substring in s. A palindrome is a string that reads the same forward and backward.',
    difficulty: 'medium',
    category: 'Strings',
    status: 'approved'
  },
  {
    id: '4',
    title: 'Merge K Sorted Lists',
    description: 'You are given an array of k linked-lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it.',
    difficulty: 'hard',
    category: 'Linked Lists',
    status: 'approved'
  },
  {
    id: '5',
    title: 'Valid Parentheses',
    description: 'Given a string s containing just the characters (, ), {, }, [ and ], determine if the input string is valid. An input string is valid if brackets are closed in correct order.',
    difficulty: 'easy',
    category: 'Stack',
    status: 'approved'
  }
]

export const sampleInterviewQuestions = [
  {
    id: '1',
    question: 'Explain the difference between var, let, and const in JavaScript',
    answer: 'var is function-scoped and can be redeclared. let is block-scoped and cannot be redeclared. const is block-scoped, cannot be redeclared or reassigned. Best practice: use const by default, let when reassignment needed, avoid var.',
    company: 'Google',
    role: 'Frontend Developer',
    category: 'JavaScript',
    status: 'approved'
  },
  {
    id: '2',
    question: 'What is the CAP theorem in distributed systems?',
    answer: 'CAP theorem states that a distributed system can only guarantee two of three properties: Consistency (all nodes see same data), Availability (system remains operational), Partition Tolerance (system continues despite network failures).',
    company: 'Amazon',
    role: 'Backend Engineer',
    category: 'System Design',
    status: 'approved'
  },
  {
    id: '3',
    question: 'How would you optimize a slow SQL query?',
    answer: 'Strategies include: adding appropriate indexes, analyzing query execution plan, avoiding SELECT *, using JOINs efficiently, limiting result sets, denormalizing when appropriate, caching frequently accessed data, and partitioning large tables.',
    company: 'Microsoft',
    role: 'Database Engineer',
    category: 'Database',
    status: 'approved'
  },
  {
    id: '4',
    question: 'Explain React Hooks and their benefits',
    answer: 'Hooks are functions that let you use state and lifecycle features in functional components. Benefits: simpler code, better code reuse through custom hooks, easier testing, no class confusion, better performance optimization.',
    company: 'Meta',
    role: 'Frontend Developer',
    category: 'React',
    status: 'approved'
  },
  {
    id: '5',
    question: 'What is Docker and why use it?',
    answer: 'Docker is a containerization platform that packages applications with dependencies. Benefits: consistent environments across dev/prod, easy deployment, isolation, scalability, version control, efficient resource usage compared to VMs.',
    company: 'Netflix',
    role: 'DevOps Engineer',
    category: 'DevOps',
    status: 'approved'
  }
]

export const sampleJobs = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'Tech Innovations Inc',
    location: 'Remote',
    type: 'internship',
    description: 'Join our team to build modern web applications using React and TypeScript. Work on real projects, learn from experienced developers, and grow your skills in a supportive environment.',
    requirements: ['React', 'JavaScript', 'HTML/CSS', 'Git', 'Problem-solving skills'],
    apply_url: 'https://example.com/apply',
    status: 'approved',
    created_at: '2 days ago'
  },
  {
    id: '2',
    title: 'Full Stack Developer',
    company: 'CloudTech Solutions',
    location: 'Bangalore, India',
    type: 'full-time',
    description: 'Build scalable web applications using modern technologies. Work with cross-functional teams to deliver high-quality software solutions. Competitive salary and benefits.',
    requirements: ['Node.js', 'React', 'MongoDB', 'AWS', '3+ years experience', 'Agile methodology'],
    apply_url: 'https://example.com/apply',
    status: 'approved',
    created_at: '1 week ago'
  },
  {
    id: '3',
    title: 'DevOps Engineer',
    company: 'DataStream Ltd',
    location: 'Hybrid - Pune',
    type: 'full-time',
    description: 'Manage CI/CD pipelines, infrastructure automation, and cloud deployments. Ensure system reliability, performance, and security. Work with cutting-edge DevOps tools.',
    requirements: ['Docker', 'Kubernetes', 'Jenkins', 'AWS/Azure', 'Linux', 'Python/Bash scripting'],
    apply_url: 'https://example.com/apply',
    status: 'approved',
    created_at: '3 days ago'
  },
  {
    id: '4',
    title: 'Machine Learning Intern',
    company: 'AI Research Labs',
    location: 'Remote',
    type: 'internship',
    description: 'Work on cutting-edge ML projects, develop models, and contribute to research initiatives. Great learning opportunity for aspiring data scientists with mentorship from experts.',
    requirements: ['Python', 'TensorFlow/PyTorch', 'Statistics', 'Data analysis', 'Academic background in CS/Math'],
    apply_url: 'https://example.com/apply',
    status: 'approved',
    created_at: '5 days ago'
  },
  {
    id: '5',
    title: 'Backend Developer',
    company: 'FinTech Innovations',
    location: 'Mumbai, India',
    type: 'full-time',
    description: 'Design and develop robust backend systems for financial applications. Work with microservices architecture, ensure security compliance, and build scalable APIs.',
    requirements: ['Java/Python', 'Spring Boot', 'PostgreSQL', 'Microservices', 'REST APIs', '2+ years experience'],
    apply_url: 'https://example.com/apply',
    status: 'approved',
    created_at: '1 week ago'
  }
]
