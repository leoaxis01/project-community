// Real educational content based on Leoaxis prototypes
// This contains actual learning materials for students

export const realResources = [
  // AWS & Cloud Computing Resources
  {
    id: 'aws-1',
    title: 'Introduction to Cloud Computing',
    content: `Cloud computing is the delivery of computing services over the internet. Learn about:
    
• What is Cloud Computing?
• Types of Cloud Services (IaaS, PaaS, SaaS)
• Cloud Deployment Models (Public, Private, Hybrid)
• Benefits of Cloud Computing
• Major Cloud Providers (AWS, Azure, GCP)
• Cloud Security Fundamentals
• Cost Management in Cloud

Key Concepts:
- On-demand self-service
- Broad network access
- Resource pooling
- Rapid elasticity
- Measured service`,
    type: 'notes',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 245,
    downvotes: 12,
    created_at: '2024-01-15'
  },
  {
    id: 'aws-2',
    title: 'AWS EC2 - Elastic Compute Cloud',
    content: `Complete guide to Amazon EC2 instances:

• EC2 Basics and Instance Types
• Launching and Configuring EC2 Instances
• Security Groups and Network Configuration
• EBS Volumes and Storage Options
• Auto Scaling and Load Balancing
• EC2 Pricing Models (On-Demand, Reserved, Spot)
• Best Practices for EC2

Hands-on Topics:
- Creating your first EC2 instance
- Connecting via SSH
- Installing web servers
- Configuring security groups
- Monitoring with CloudWatch`,
    type: 'notes',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 312,
    downvotes: 18,
    created_at: '2024-01-14'
  },
  {
    id: 'aws-3',
    title: 'AWS S3 - Simple Storage Service',
    content: `Master AWS S3 for object storage:

• S3 Buckets and Objects
• Storage Classes (Standard, IA, Glacier)
• Versioning and Lifecycle Policies
• S3 Security and Access Control
• Static Website Hosting
• S3 Transfer Acceleration
• Cross-Region Replication

Practical Applications:
- Hosting static websites
- Backup and archival
- Data lakes
- Content distribution
- Application data storage`,
    type: 'notes',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 289,
    downvotes: 15,
    created_at: '2024-01-13'
  },
  {
    id: 'aws-4',
    title: 'AWS Lambda and Serverless Computing',
    content: `Build serverless applications with AWS Lambda:

• Introduction to Serverless Architecture
• Lambda Functions and Triggers
• Event-Driven Programming
• API Gateway Integration
• DynamoDB with Lambda
• Lambda Layers and Dependencies
• Monitoring and Debugging

Use Cases:
- Real-time file processing
- API backends
- Scheduled tasks
- Stream processing
- IoT backends`,
    type: 'labs',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 267,
    downvotes: 14,
    created_at: '2024-01-12'
  },
  {
    id: 'aws-5',
    title: 'AWS VPC - Virtual Private Cloud',
    content: `Network fundamentals in AWS:

• VPC Basics and CIDR Blocks
• Subnets (Public and Private)
• Internet Gateway and NAT Gateway
• Route Tables and Network ACLs
• Security Groups vs NACLs
• VPC Peering and Transit Gateway
• VPN and Direct Connect

Network Architecture:
- Multi-tier applications
- Hybrid cloud connectivity
- Network isolation
- High availability design`,
    type: 'notes',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 198,
    downvotes: 11,
    created_at: '2024-01-11'
  },

  // Programming & Development
  {
    id: 'prog-1',
    title: 'JavaScript Fundamentals',
    content: `Master JavaScript basics:

• Variables and Data Types
• Functions and Scope
• Arrays and Objects
• DOM Manipulation
• Event Handling
• Asynchronous JavaScript (Promises, Async/Await)
• ES6+ Features

Topics Covered:
- let, const, var
- Arrow functions
- Destructuring
- Spread operator
- Template literals
- Modules`,
    type: 'notes',
    topic: 'Programming',
    status: 'approved',
    upvotes: 456,
    downvotes: 23,
    created_at: '2024-01-10'
  },
  {
    id: 'prog-2',
    title: 'Python Programming Essentials',
    content: `Complete Python guide for beginners:

• Python Syntax and Basics
• Data Structures (Lists, Tuples, Dictionaries, Sets)
• Functions and Modules
• Object-Oriented Programming
• File Handling
• Exception Handling
• Popular Libraries (NumPy, Pandas, Requests)

Projects:
- Web scraping
- Data analysis
- Automation scripts
- API integration`,
    type: 'notes',
    topic: 'Programming',
    status: 'approved',
    upvotes: 389,
    downvotes: 19,
    created_at: '2024-01-09'
  },
  {
    id: 'prog-3',
    title: 'React.js Complete Guide',
    content: `Build modern web applications with React:

• Components and Props
• State and Lifecycle
• Hooks (useState, useEffect, useContext)
• Event Handling
• Forms and Controlled Components
• React Router
• State Management (Context API, Redux)

Advanced Topics:
- Custom hooks
- Performance optimization
- Code splitting
- Testing with Jest`,
    type: 'labs',
    topic: 'Programming',
    status: 'approved',
    upvotes: 423,
    downvotes: 21,
    created_at: '2024-01-08'
  },

  // Database
  {
    id: 'db-1',
    title: 'SQL Database Fundamentals',
    content: `Learn SQL from scratch:

• Database Design Principles
• SQL Syntax and Queries
• SELECT, INSERT, UPDATE, DELETE
• JOINs (INNER, LEFT, RIGHT, FULL)
• Aggregate Functions
• Subqueries and Views
• Indexes and Performance
• Transactions and ACID Properties

Practice Queries:
- Data retrieval
- Data manipulation
- Complex joins
- Optimization techniques`,
    type: 'notes',
    topic: 'Database',
    status: 'approved',
    upvotes: 334,
    downvotes: 17,
    created_at: '2024-01-07'
  },
  {
    id: 'db-2',
    title: 'MongoDB NoSQL Database',
    content: `Master MongoDB for modern applications:

• NoSQL vs SQL
• MongoDB Architecture
• Documents and Collections
• CRUD Operations
• Aggregation Pipeline
• Indexing Strategies
• Replication and Sharding
• MongoDB with Node.js

Use Cases:
- Content management
- Real-time analytics
- IoT applications
- Mobile backends`,
    type: 'labs',
    topic: 'Database',
    status: 'approved',
    upvotes: 278,
    downvotes: 15,
    created_at: '2024-01-06'
  },

  // DevOps
  {
    id: 'devops-1',
    title: 'Docker Containerization',
    content: `Containerize your applications with Docker:

• What is Docker?
• Images and Containers
• Dockerfile Best Practices
• Docker Compose
• Networking in Docker
• Volumes and Data Persistence
• Docker Registry and Hub

Practical Examples:
- Containerizing web apps
- Multi-container applications
- Development environments
- CI/CD integration`,
    type: 'labs',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 367,
    downvotes: 19,
    created_at: '2024-01-05'
  },
  {
    id: 'devops-2',
    title: 'Kubernetes Orchestration',
    content: `Deploy and manage containers at scale:

• Kubernetes Architecture
• Pods, Services, and Deployments
• ConfigMaps and Secrets
• Persistent Volumes
• Ingress and Load Balancing
• Scaling and Auto-scaling
• Monitoring and Logging

Deployment Strategies:
- Rolling updates
- Blue-green deployment
- Canary releases
- A/B testing`,
    type: 'presentations',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 298,
    downvotes: 16,
    created_at: '2024-01-04'
  },
  {
    id: 'devops-3',
    title: 'CI/CD with Jenkins',
    content: `Automate your deployment pipeline:

• Continuous Integration Basics
• Jenkins Installation and Setup
• Creating Jenkins Pipelines
• Integrating with Git
• Automated Testing
• Deployment Automation
• Pipeline as Code (Jenkinsfile)

Pipeline Stages:
- Build
- Test
- Deploy
- Monitor`,
    type: 'labs',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 256,
    downvotes: 13,
    created_at: '2024-01-03'
  },

  // AI & Machine Learning
  {
    id: 'ai-1',
    title: 'Machine Learning Basics',
    content: `Introduction to Machine Learning:

• What is Machine Learning?
• Types of ML (Supervised, Unsupervised, Reinforcement)
• Linear Regression
• Logistic Regression
• Decision Trees
• Random Forests
• Model Evaluation Metrics

Key Concepts:
- Training and testing data
- Overfitting and underfitting
- Cross-validation
- Feature engineering`,
    type: 'notes',
    topic: 'AI & ML',
    status: 'approved',
    upvotes: 412,
    downvotes: 22,
    created_at: '2024-01-02'
  },
  {
    id: 'ai-2',
    title: 'Neural Networks and Deep Learning',
    content: `Deep dive into neural networks:

• Perceptrons and Neural Networks
• Activation Functions
• Backpropagation
• Convolutional Neural Networks (CNN)
• Recurrent Neural Networks (RNN)
• Transfer Learning
• Popular Frameworks (TensorFlow, PyTorch)

Applications:
- Image classification
- Natural language processing
- Time series prediction
- Recommendation systems`,
    type: 'presentations',
    topic: 'AI & ML',
    status: 'approved',
    upvotes: 378,
    downvotes: 20,
    created_at: '2024-01-01'
  },

  // Security
  {
    id: 'sec-1',
    title: 'Web Application Security',
    content: `Secure your web applications:

• OWASP Top 10 Vulnerabilities
• SQL Injection Prevention
• Cross-Site Scripting (XSS)
• Cross-Site Request Forgery (CSRF)
• Authentication and Authorization
• Secure Password Storage
• HTTPS and SSL/TLS

Security Best Practices:
- Input validation
- Output encoding
- Secure session management
- Security headers`,
    type: 'notes',
    topic: 'Security',
    status: 'approved',
    upvotes: 345,
    downvotes: 18,
    created_at: '2023-12-30'
  },

  // Networking
  {
    id: 'net-1',
    title: 'Computer Networks Fundamentals',
    content: `Understanding computer networks:

• OSI Model (7 Layers)
• TCP/IP Protocol Suite
• IP Addressing and Subnetting
• DNS and DHCP
• Routing and Switching
• Network Security
• Wireless Networks

Protocols Covered:
- HTTP/HTTPS
- FTP/SFTP
- SSH
- SMTP/POP3/IMAP`,
    type: 'notes',
    topic: 'Networking',
    status: 'approved',
    upvotes: 289,
    downvotes: 15,
    created_at: '2023-12-29'
  },

  // SDLC
  {
    id: 'sdlc-1',
    title: 'Agile and Scrum Methodology',
    content: `Master Agile development:

• Agile Principles and Values
• Scrum Framework
• Sprint Planning
• Daily Standups
• Sprint Review and Retrospective
• User Stories and Story Points
• Kanban vs Scrum

Roles in Scrum:
- Product Owner
- Scrum Master
- Development Team
- Stakeholders`,
    type: 'presentations',
    topic: 'SDLC',
    status: 'approved',
    upvotes: 267,
    downvotes: 14,
    created_at: '2023-12-28'
  },
  {
    id: 'sdlc-2',
    title: 'Software Testing Fundamentals',
    content: `Quality assurance and testing:

• Types of Testing (Unit, Integration, E2E)
• Test-Driven Development (TDD)
• Behavior-Driven Development (BDD)
• Testing Frameworks (Jest, Mocha, Pytest)
• Test Automation
• Performance Testing
• Security Testing

Testing Best Practices:
- Write testable code
- Test coverage
- Continuous testing
- Bug tracking`,
    type: 'notes',
    topic: 'SDLC',
    status: 'approved',
    upvotes: 234,
    downvotes: 12,
    created_at: '2023-12-27'
  }
]

// Export for use in components
export default realResources


// Quizzes
export const quizzes = [
  {
    id: 'quiz-1',
    title: 'AWS Fundamentals Quiz',
    content: `Test your AWS knowledge:

1. What does EC2 stand for?
   a) Elastic Cloud Compute
   b) Elastic Compute Cloud ✓
   c) Electronic Cloud Computing
   d) Elastic Computing Center

2. Which AWS service is used for object storage?
   a) EBS
   b) EFS
   c) S3 ✓
   d) RDS

3. What is the default VPC CIDR block?
   a) 10.0.0.0/16
   b) 172.31.0.0/16 ✓
   c) 192.168.0.0/16
   d) 10.10.0.0/16

4. Which service provides serverless computing?
   a) EC2
   b) Lambda ✓
   c) ECS
   d) Lightsail

5. What is the maximum size of an S3 object?
   a) 5 GB
   b) 50 GB
   c) 500 GB
   d) 5 TB ✓

Score: Test yourself and check answers!`,
    type: 'quizzes',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 189,
    downvotes: 8,
    created_at: '2024-01-16'
  },
  {
    id: 'quiz-2',
    title: 'JavaScript Basics Quiz',
    content: `Test your JavaScript knowledge:

1. Which keyword is used to declare a block-scoped variable?
   a) var
   b) let ✓
   c) const
   d) function

2. What does '===' check?
   a) Value only
   b) Type only
   c) Value and type ✓
   d) Neither

3. Which method adds an element to the end of an array?
   a) push() ✓
   b) pop()
   c) shift()
   d) unshift()

4. What is a closure in JavaScript?
   a) A loop
   b) A function with access to outer scope ✓
   c) A class
   d) An object

5. Which is NOT a JavaScript data type?
   a) String
   b) Number
   c) Character ✓
   d) Boolean

Practice makes perfect!`,
    type: 'quizzes',
    topic: 'Programming',
    status: 'approved',
    upvotes: 234,
    downvotes: 11,
    created_at: '2024-01-17'
  }
]

// Presentations
export const presentations = [
  {
    id: 'pres-1',
    title: 'Cloud Computing Architecture',
    content: `Comprehensive presentation on cloud architecture:

📊 Slide 1: Introduction to Cloud Computing
- Definition and evolution
- Key characteristics
- Service models (IaaS, PaaS, SaaS)

📊 Slide 2: Cloud Deployment Models
- Public Cloud
- Private Cloud
- Hybrid Cloud
- Multi-Cloud

📊 Slide 3: AWS Global Infrastructure
- Regions and Availability Zones
- Edge Locations
- Local Zones

📊 Slide 4: Core AWS Services
- Compute: EC2, Lambda, ECS
- Storage: S3, EBS, EFS
- Database: RDS, DynamoDB
- Networking: VPC, Route 53

📊 Slide 5: Cloud Security
- Shared Responsibility Model
- IAM and Access Control
- Encryption
- Compliance

📊 Slide 6: Cost Optimization
- Right-sizing
- Reserved Instances
- Spot Instances
- Cost monitoring tools

📊 Slide 7: Best Practices
- High availability design
- Disaster recovery
- Monitoring and logging
- Automation

Download for full presentation with diagrams!`,
    type: 'presentations',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 298,
    downvotes: 14,
    created_at: '2024-01-18'
  },
  {
    id: 'pres-2',
    title: 'DevOps Culture and Practices',
    content: `Complete DevOps presentation:

📊 Slide 1: What is DevOps?
- Culture, not just tools
- Breaking down silos
- Collaboration between Dev and Ops

📊 Slide 2: DevOps Principles
- Automation
- Continuous Integration
- Continuous Delivery
- Infrastructure as Code

📊 Slide 3: CI/CD Pipeline
- Source Control
- Build
- Test
- Deploy
- Monitor

📊 Slide 4: DevOps Tools
- Version Control: Git
- CI/CD: Jenkins, GitLab CI
- Containers: Docker, Kubernetes
- Monitoring: Prometheus, Grafana

📊 Slide 5: Benefits of DevOps
- Faster delivery
- Improved quality
- Better collaboration
- Reduced costs

📊 Slide 6: Implementing DevOps
- Start small
- Automate incrementally
- Measure everything
- Continuous improvement

Full presentation available for download!`,
    type: 'presentations',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 267,
    downvotes: 13,
    created_at: '2024-01-19'
  }
]

// Roadmaps (as presentations)
export const roadmaps = [
  {
    id: 'road-1',
    title: 'Full Stack Developer Roadmap 2024',
    content: `Complete roadmap to become a Full Stack Developer:

🎯 Phase 1: Fundamentals (2-3 months)
✓ HTML5 & CSS3
✓ JavaScript ES6+
✓ Git & GitHub
✓ Command Line Basics
✓ VS Code

🎯 Phase 2: Frontend (3-4 months)
✓ React.js
✓ State Management (Redux/Context)
✓ TypeScript
✓ Tailwind CSS
✓ Responsive Design

🎯 Phase 3: Backend (3-4 months)
✓ Node.js & Express
✓ RESTful APIs
✓ Authentication & Authorization
✓ Database (SQL & NoSQL)
✓ API Security

🎯 Phase 4: DevOps & Deployment (2 months)
✓ Docker
✓ CI/CD
✓ Cloud Platforms (AWS/Azure)
✓ Monitoring & Logging

🎯 Phase 5: Advanced Topics (Ongoing)
✓ Microservices
✓ GraphQL
✓ Testing (Unit, Integration, E2E)
✓ Performance Optimization
✓ System Design

📚 Resources:
- Online courses
- Documentation
- Practice projects
- Open source contributions

⏱️ Total Timeline: 10-12 months
💼 Job Ready: Portfolio + Projects + Interview Prep`,
    type: 'presentations',
    topic: 'Programming',
    status: 'approved',
    upvotes: 456,
    downvotes: 19,
    created_at: '2024-01-20'
  },
  {
    id: 'road-2',
    title: 'AWS Solutions Architect Learning Path',
    content: `Your path to AWS Solutions Architect certification:

🎯 Month 1: AWS Fundamentals
✓ Cloud Computing Basics
✓ AWS Global Infrastructure
✓ IAM (Users, Groups, Roles, Policies)
✓ EC2 Basics
✓ S3 Fundamentals

🎯 Month 2: Core Services
✓ VPC and Networking
✓ EBS and EFS
✓ RDS and DynamoDB
✓ Route 53
✓ CloudFront

🎯 Month 3: Advanced Services
✓ Lambda and Serverless
✓ ECS and EKS
✓ SNS and SQS
✓ CloudWatch
✓ CloudFormation

🎯 Month 4: Architecture & Design
✓ High Availability
✓ Fault Tolerance
✓ Disaster Recovery
✓ Cost Optimization
✓ Security Best Practices

🎯 Month 5: Practice & Exam Prep
✓ Practice exams
✓ Hands-on labs
✓ Review weak areas
✓ Time management
✓ Exam strategies

📚 Study Resources:
- AWS Documentation
- AWS Training
- Practice Labs
- Community Forums

💰 Exam: AWS Certified Solutions Architect - Associate
⏱️ Timeline: 5-6 months
🎓 Certification: Industry recognized`,
    type: 'presentations',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 389,
    downvotes: 17,
    created_at: '2024-01-21'
  }
]

// Games (Interactive Learning)
export const games = [
  {
    id: 'game-1',
    title: 'AWS Service Matcher Game',
    content: `🎮 Interactive AWS Learning Game!

Match the AWS service with its description:

Round 1: Storage Services
1. S3 → Object Storage ✓
2. EBS → Block Storage ✓
3. EFS → File Storage ✓
4. Glacier → Archive Storage ✓

Round 2: Compute Services
1. EC2 → Virtual Servers ✓
2. Lambda → Serverless Functions ✓
3. ECS → Container Service ✓
4. Lightsail → Simple VPS ✓

Round 3: Database Services
1. RDS → Relational Database ✓
2. DynamoDB → NoSQL Database ✓
3. ElastiCache → In-Memory Cache ✓
4. Redshift → Data Warehouse ✓

Round 4: Networking
1. VPC → Virtual Network ✓
2. Route 53 → DNS Service ✓
3. CloudFront → CDN ✓
4. API Gateway → API Management ✓

🏆 Score: 16/16 = AWS Expert!
🥇 12-15 = Advanced
🥈 8-11 = Intermediate
🥉 4-7 = Beginner

Play again to improve your score!`,
    type: 'games',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 312,
    downvotes: 15,
    created_at: '2024-01-22'
  },
  {
    id: 'game-2',
    title: 'Code Debugging Challenge',
    content: `🎮 Find and Fix the Bugs!

Challenge 1: JavaScript Bug
\`\`\`javascript
function addNumbers(a, b) {
  return a + b;  // Bug: No type checking
}
console.log(addNumbers("5", 3)); // Output: "53"
\`\`\`
Fix: Add type validation or use TypeScript

Challenge 2: React Bug
\`\`\`javascript
function Counter() {
  let count = 0;  // Bug: Not using state
  return <button onClick={() => count++}>{count}</button>;
}
\`\`\`
Fix: Use useState hook

Challenge 3: Async Bug
\`\`\`javascript
async function fetchData() {
  const data = fetch('/api/data');  // Bug: Missing await
  console.log(data);  // Logs Promise, not data
}
\`\`\`
Fix: Add await before fetch

Challenge 4: CSS Bug
\`\`\`css
.container {
  width: 100%;
  padding: 20px;
  box-sizing: content-box;  /* Bug: Causes overflow */
}
\`\`\`
Fix: Use box-sizing: border-box

🏆 Found all bugs? You're a debugging master!
💡 Tip: Always test edge cases!`,
    type: 'games',
    topic: 'Programming',
    status: 'approved',
    upvotes: 278,
    downvotes: 12,
    created_at: '2024-01-23'
  },
  {
    id: 'game-3',
    title: 'SQL Query Challenge',
    content: `🎮 SQL Puzzle Game!

Database: employees
| id | name    | department | salary |
|----|---------|------------|--------|
| 1  | Alice   | IT         | 70000  |
| 2  | Bob     | HR         | 60000  |
| 3  | Charlie | IT         | 80000  |
| 4  | Diana   | Sales      | 65000  |

Challenge 1: Find highest paid employee
Query: SELECT * FROM employees ORDER BY salary DESC LIMIT 1;
Answer: Charlie, 80000 ✓

Challenge 2: Average salary by department
Query: SELECT department, AVG(salary) FROM employees GROUP BY department;
Answer: IT: 75000, HR: 60000, Sales: 65000 ✓

Challenge 3: Employees earning more than average
Query: SELECT * FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);
Answer: Alice, Charlie ✓

Challenge 4: Count employees per department
Query: SELECT department, COUNT(*) FROM employees GROUP BY department;
Answer: IT: 2, HR: 1, Sales: 1 ✓

🏆 All correct? SQL Master!
📚 Practice more complex queries!`,
    type: 'games',
    topic: 'Database',
    status: 'approved',
    upvotes: 245,
    downvotes: 11,
    created_at: '2024-01-24'
  }
]

// Combine all resources
export const allResources = [
  ...realResources,
  ...quizzes,
  ...presentations,
  ...roadmaps,
  ...games
]
