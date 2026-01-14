// DevOps - Complete Resource Collection

export const devopsResources = [
  // ========== NOTES (6) ==========
  {
    id: 'devops-note-1',
    title: '🚀 DevOps Fundamentals',
    content: `# DevOps Introduction

## What is DevOps? 🔄
Culture and practices that combine software development (Dev) and IT operations (Ops)!

## Core Principles 🎯
- **Automation** → Automate repetitive tasks
- **Continuous Integration** → Merge code frequently
- **Continuous Delivery** → Deploy automatically
- **Monitoring** → Track everything
- **Collaboration** → Break down silos

## DevOps Lifecycle 🔁
Plan → Code → Build → Test → Release → Deploy → Operate → Monitor

## Key Benefits ✅
- Faster delivery
- Better quality
- Improved collaboration
- Reduced costs
- Higher reliability`,
    type: 'notes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 712,
    downvotes: 19,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['devops', 'fundamentals', 'ci-cd']
  },

  {
    id: 'devops-note-2',
    title: '🐳 Docker Containerization',
    content: `# Docker Complete Guide

## What is Docker? 📦
Platform for developing, shipping, and running applications in containers!

## Key Concepts 🎯
- **Image** → Blueprint for container
- **Container** → Running instance
- **Dockerfile** → Instructions to build image
- **Registry** → Store for images (Docker Hub)

## Dockerfile Example 🔥
\`\`\`dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
\`\`\`

## Essential Commands 💻
\`\`\`bash
# Build image
docker build -t myapp:1.0 .

# Run container
docker run -p 3000:3000 myapp:1.0

# List containers
docker ps

# Stop container
docker stop <container-id>

# Remove container
docker rm <container-id>
\`\`\`

## Docker Compose 🎼
\`\`\`yaml
version: '3.8'
services:
  web:
    build: .
    ports:
      - "3000:3000"
  db:
    image: postgres:14
    environment:
      POSTGRES_PASSWORD: secret
\`\`\``,
    type: 'notes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 823,
    downvotes: 22,
    created_at: '2024-01-19',
    difficulty: 'beginner',
    readTime: '16 min',
    tags: ['docker', 'containers', 'devops']
  },

  {
    id: 'devops-note-3',
    title: '☸️ Kubernetes Orchestration',
    content: `# Kubernetes Guide

## What is Kubernetes? 🚢
Container orchestration platform for automating deployment, scaling, and management!

## Core Components 🎯
- **Pod** → Smallest deployable unit
- **Service** → Expose pods to network
- **Deployment** → Manage pod replicas
- **ConfigMap** → Configuration data
- **Secret** → Sensitive data

## Basic Deployment 🔥
\`\`\`yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp
spec:
  replicas: 3
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
    spec:
      containers:
      - name: myapp
        image: myapp:1.0
        ports:
        - containerPort: 3000
\`\`\`

## kubectl Commands 💻
\`\`\`bash
# Get resources
kubectl get pods
kubectl get services

# Apply configuration
kubectl apply -f deployment.yaml

# Scale deployment
kubectl scale deployment myapp --replicas=5

# View logs
kubectl logs <pod-name>
\`\`\``,
    type: 'notes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 689,
    downvotes: 18,
    created_at: '2024-01-18',
    difficulty: 'intermediate',
    readTime: '18 min',
    tags: ['kubernetes', 'k8s', 'orchestration']
  },

  {
    id: 'devops-note-4',
    title: '🔄 CI/CD Pipelines',
    content: `# CI/CD Complete Guide

## What is CI/CD? 🚀
Continuous Integration and Continuous Delivery/Deployment!

## CI/CD Tools 🛠️
- GitHub Actions
- GitLab CI
- Jenkins
- CircleCI
- Travis CI

## GitHub Actions Example 🔥
\`\`\`yaml
name: CI/CD Pipeline

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
      - run: npm run build
      - name: Deploy
        run: |
          # Deploy commands
\`\`\`

## Best Practices ✅
- Run tests automatically
- Build on every commit
- Deploy to staging first
- Automated rollbacks
- Monitor deployments`,
    type: 'notes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 756,
    downvotes: 20,
    created_at: '2024-01-17',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['ci-cd', 'automation', 'github-actions']
  },

  {
    id: 'devops-note-5',
    title: '📊 Monitoring & Logging',
    content: `# Monitoring & Logging Guide

## Why Monitor? 👀
You can't fix what you can't see!

## Monitoring Tools 🛠️
- **Prometheus** → Metrics collection
- **Grafana** → Visualization
- **ELK Stack** → Logging (Elasticsearch, Logstash, Kibana)
- **Datadog** → All-in-one monitoring

## Key Metrics 📈
- CPU usage
- Memory usage
- Response time
- Error rate
- Request rate
- Uptime

## Prometheus Example 🔥
\`\`\`yaml
scrape_configs:
  - job_name: 'myapp'
    static_configs:
      - targets: ['localhost:3000']
\`\`\`

## Logging Best Practices ✅
- Use structured logging
- Include context
- Set appropriate log levels
- Centralize logs
- Set up alerts`,
    type: 'notes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 645,
    downvotes: 17,
    created_at: '2024-01-16',
    difficulty: 'intermediate',
    readTime: '14 min',
    tags: ['monitoring', 'logging', 'prometheus']
  },

  {
    id: 'devops-note-6',
    title: '🏗️ Infrastructure as Code (IaC)',
    content: `# Infrastructure as Code Guide

## What is IaC? 📝
Managing infrastructure through code instead of manual processes!

## Popular Tools 🛠️
- **Terraform** → Multi-cloud provisioning
- **Ansible** → Configuration management
- **CloudFormation** → AWS-specific
- **Pulumi** → Programming language-based

## Terraform Example 🔥
\`\`\`hcl
provider "aws" {
  region = "us-east-1"
}

resource "aws_instance" "web" {
  ami           = "ami-0c55b159cbfafe1f0"
  instance_type = "t2.micro"
  
  tags = {
    Name = "WebServer"
  }
}
\`\`\`

## Benefits ✅
- Version control
- Reproducibility
- Consistency
- Documentation
- Automation`,
    type: 'notes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 598,
    downvotes: 16,
    created_at: '2024-01-15',
    difficulty: 'advanced',
    readTime: '17 min',
    tags: ['iac', 'terraform', 'automation']
  },

  // ========== LABS (5) ==========
  {
    id: 'devops-lab-1',
    title: '🧪 Dockerize a Full-Stack App',
    content: `# Docker Lab

## What You'll Build 🐳
Containerize a full-stack application with Docker Compose!

## Components
- Frontend (React)
- Backend (Node.js)
- Database (PostgreSQL)
- Nginx reverse proxy

## Skills Learned
- Writing Dockerfiles
- Multi-stage builds
- Docker Compose
- Networking
- Volumes`,
    type: 'labs',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 734,
    downvotes: 19,
    created_at: '2024-01-14',
    difficulty: 'beginner',
    readTime: '35 min',
    tags: ['docker', 'containers', 'project']
  },

  {
    id: 'devops-lab-2',
    title: '🧪 Build CI/CD Pipeline',
    content: `# CI/CD Pipeline Lab

## What You'll Build 🚀
Complete CI/CD pipeline with GitHub Actions!

## Pipeline Stages
1. Lint code
2. Run tests
3. Build Docker image
4. Push to registry
5. Deploy to staging
6. Deploy to production

## Features
- Automated testing
- Code quality checks
- Deployment automation
- Rollback capability`,
    type: 'labs',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 812,
    downvotes: 21,
    created_at: '2024-01-13',
    difficulty: 'intermediate',
    readTime: '45 min',
    tags: ['ci-cd', 'github-actions', 'automation']
  },

  {
    id: 'devops-lab-3',
    title: '🧪 Deploy to Kubernetes',
    content: `# Kubernetes Deployment Lab

## What You'll Build ☸️
Deploy and scale application on Kubernetes!

## Components
- Deployments
- Services
- Ingress
- ConfigMaps
- Secrets

## Skills
- kubectl commands
- YAML configuration
- Scaling
- Rolling updates
- Health checks`,
    type: 'labs',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 678,
    downvotes: 18,
    created_at: '2024-01-12',
    difficulty: 'advanced',
    readTime: '50 min',
    tags: ['kubernetes', 'deployment', 'k8s']
  },

  {
    id: 'devops-lab-4',
    title: '🧪 Setup Monitoring Stack',
    content: `# Monitoring Lab

## What You'll Build 📊
Complete monitoring solution with Prometheus and Grafana!

## Components
- Prometheus for metrics
- Grafana for dashboards
- Node Exporter
- Alert Manager

## Dashboards
- System metrics
- Application metrics
- Custom alerts
- Performance tracking`,
    type: 'labs',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 623,
    downvotes: 17,
    created_at: '2024-01-11',
    difficulty: 'intermediate',
    readTime: '40 min',
    tags: ['monitoring', 'prometheus', 'grafana']
  },

  {
    id: 'devops-lab-5',
    title: '🧪 Infrastructure with Terraform',
    content: `# Terraform Lab

## What You'll Build 🏗️
Provision cloud infrastructure with Terraform!

## Resources
- VPC and subnets
- EC2 instances
- Load balancer
- RDS database
- S3 buckets

## Skills
- HCL syntax
- State management
- Modules
- Variables
- Outputs`,
    type: 'labs',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 589,
    downvotes: 16,
    created_at: '2024-01-10',
    difficulty: 'advanced',
    readTime: '55 min',
    tags: ['terraform', 'iac', 'aws']
  },

  // ========== QUIZZES (5) ==========
  {
    id: 'devops-quiz-1',
    title: '📝 DevOps Fundamentals Quiz',
    content: `Test your knowledge of DevOps principles and practices.`,
    type: 'quizzes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 456,
    downvotes: 12,
    created_at: '2024-01-09',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['devops', 'quiz', 'fundamentals']
  },

  {
    id: 'devops-quiz-2',
    title: '📝 Docker & Containers Quiz',
    content: `Quiz on Docker concepts, commands, and best practices.`,
    type: 'quizzes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 489,
    downvotes: 13,
    created_at: '2024-01-08',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['docker', 'containers', 'quiz']
  },

  {
    id: 'devops-quiz-3',
    title: '📝 Kubernetes Knowledge Test',
    content: `Test your understanding of K8s architecture and components.`,
    type: 'quizzes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 423,
    downvotes: 11,
    created_at: '2024-01-07',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['kubernetes', 'k8s', 'quiz']
  },

  {
    id: 'devops-quiz-4',
    title: '📝 CI/CD Pipeline Quiz',
    content: `Quiz on continuous integration and deployment practices.`,
    type: 'quizzes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 445,
    downvotes: 12,
    created_at: '2024-01-06',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['ci-cd', 'automation', 'quiz']
  },

  {
    id: 'devops-quiz-5',
    title: '📝 Infrastructure as Code Quiz',
    content: `Test your knowledge of Terraform, Ansible, and IaC concepts.`,
    type: 'quizzes',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 398,
    downvotes: 10,
    created_at: '2024-01-05',
    difficulty: 'advanced',
    readTime: '14 min',
    tags: ['iac', 'terraform', 'quiz']
  },

  // ========== GAMES (5) ==========
  {
    id: 'devops-game-1',
    title: '🎮 Docker Command Challenge',
    content: `Master Docker commands in this interactive game!`,
    type: 'games',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 512,
    downvotes: 14,
    created_at: '2024-01-04',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['docker', 'game', 'commands']
  },

  {
    id: 'devops-game-2',
    title: '🎮 Pipeline Builder',
    content: `Build CI/CD pipelines by connecting the right stages!`,
    type: 'games',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 545,
    downvotes: 15,
    created_at: '2024-01-03',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['ci-cd', 'game', 'pipeline']
  },

  {
    id: 'devops-game-3',
    title: '🎮 Kubernetes Troubleshooter',
    content: `Debug and fix Kubernetes deployment issues!`,
    type: 'games',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 478,
    downvotes: 13,
    created_at: '2024-01-02',
    difficulty: 'advanced',
    readTime: '20 min',
    tags: ['kubernetes', 'debugging', 'game']
  },

  {
    id: 'devops-game-4',
    title: '🎮 Infrastructure Architect',
    content: `Design cloud infrastructure to meet requirements!`,
    type: 'games',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 456,
    downvotes: 12,
    created_at: '2024-01-01',
    difficulty: 'intermediate',
    readTime: '18 min',
    tags: ['infrastructure', 'game', 'architecture']
  },

  {
    id: 'devops-game-5',
    title: '🎮 Monitoring Dashboard Race',
    content: `Set up monitoring dashboards faster than opponents!`,
    type: 'games',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 423,
    downvotes: 11,
    created_at: '2023-12-31',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['monitoring', 'game', 'dashboards']
  },

  // ========== PRESENTATIONS (5) ==========
  {
    id: 'devops-pres-1',
    title: '📊 DevOps Career Roadmap 2024',
    content: `Complete path from beginner to DevOps engineer.`,
    type: 'presentations',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 712,
    downvotes: 19,
    created_at: '2023-12-30',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['roadmap', 'career', 'devops']
  },

  {
    id: 'devops-pres-2',
    title: '📊 Docker vs Kubernetes',
    content: `Understanding the difference and when to use each.`,
    type: 'presentations',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 678,
    downvotes: 18,
    created_at: '2023-12-29',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['docker', 'kubernetes', 'comparison']
  },

  {
    id: 'devops-pres-3',
    title: '📊 CI/CD Best Practices',
    content: `Proven strategies for effective CI/CD pipelines.`,
    type: 'presentations',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 645,
    downvotes: 17,
    created_at: '2023-12-28',
    difficulty: 'intermediate',
    readTime: '14 min',
    tags: ['ci-cd', 'best-practices', 'automation']
  },

  {
    id: 'devops-pres-4',
    title: '📊 Cloud Platforms Comparison',
    content: `AWS vs Azure vs GCP - features, pricing, and use cases.`,
    type: 'presentations',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 623,
    downvotes: 16,
    created_at: '2023-12-27',
    difficulty: 'intermediate',
    readTime: '16 min',
    tags: ['cloud', 'aws', 'azure', 'gcp']
  },

  {
    id: 'devops-pres-5',
    title: '📊 DevOps Security (DevSecOps)',
    content: `Integrating security into DevOps practices.`,
    type: 'presentations',
    topic: 'DevOps',
    status: 'approved',
    upvotes: 589,
    downvotes: 15,
    created_at: '2023-12-26',
    difficulty: 'advanced',
    readTime: '15 min',
    tags: ['security', 'devsecops', 'devops']
  },
];

export default devopsResources;
