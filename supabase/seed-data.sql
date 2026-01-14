-- Seed data for Leoaxis Student Platform
-- This file contains sample data based on the prototype references

-- Insert sample admin user (you'll need to create this user in Supabase Auth first)
-- Then update the user_id below with the actual UUID

-- Sample topics and categories
INSERT INTO public.resources (title, content, type, topic, status, submitted_by, upvotes, downvotes) VALUES
-- Cloud/AWS Resources
('Introduction to AWS Cloud Computing', 'Comprehensive guide covering AWS fundamentals, EC2, S3, RDS, Lambda, and core services. Learn about cloud architecture, deployment models, and best practices for building scalable applications on AWS.', 'notes', 'Cloud/AWS', 'approved', '00000000-0000-0000-0000-000000000000', 45, 2),
('AWS Lambda Serverless Tutorial', 'Step-by-step tutorial on building serverless applications using AWS Lambda. Covers function creation, triggers, API Gateway integration, and deployment strategies.', 'labs', 'Cloud/AWS', 'approved', '00000000-0000-0000-0000-000000000000', 38, 1),
('AWS Solutions Architect Prep', 'Complete preparation guide for AWS Solutions Architect certification. Includes architecture patterns, security best practices, and cost optimization strategies.', 'presentations', 'Cloud/AWS', 'approved', '00000000-0000-0000-0000-000000000000', 52, 3),

-- AI & ML Resources
('Machine Learning Fundamentals', 'Introduction to machine learning concepts including supervised learning, unsupervised learning, neural networks, and deep learning. Covers algorithms like linear regression, decision trees, and clustering.', 'notes', 'AI & ML', 'approved', '00000000-0000-0000-0000-000000000000', 67, 4),
('Python for Data Science Lab', 'Hands-on lab using Python libraries like NumPy, Pandas, Matplotlib, and Scikit-learn. Build predictive models and visualize data effectively.', 'labs', 'AI & ML', 'approved', '00000000-0000-0000-0000-000000000000', 54, 2),
('Neural Networks Deep Dive', 'Advanced presentation on neural network architectures, backpropagation, activation functions, and optimization techniques. Includes CNN and RNN examples.', 'presentations', 'AI & ML', 'approved', '00000000-0000-0000-0000-000000000000', 43, 5),

-- DevOps Resources
('DevOps Principles and Practices', 'Complete guide to DevOps culture, CI/CD pipelines, infrastructure as code, and automation. Learn about tools like Jenkins, Docker, Kubernetes, and Terraform.', 'notes', 'DevOps', 'approved', '00000000-0000-0000-0000-000000000000', 41, 3),
('Docker Containerization Lab', 'Practical lab on Docker fundamentals, creating Dockerfiles, managing containers, Docker Compose, and container orchestration basics.', 'labs', 'DevOps', 'approved', '00000000-0000-0000-0000-000000000000', 49, 2),
('Kubernetes Deployment Guide', 'Comprehensive presentation on Kubernetes architecture, pods, services, deployments, and scaling strategies for containerized applications.', 'presentations', 'DevOps', 'approved', '00000000-0000-0000-0000-000000000000', 36, 1),

-- Programming Resources
('JavaScript ES6+ Features', 'Modern JavaScript guide covering arrow functions, promises, async/await, destructuring, spread operators, modules, and more.', 'notes', 'Programming', 'approved', '00000000-0000-0000-0000-000000000000', 58, 3),
('React Hooks Complete Guide', 'In-depth tutorial on React Hooks including useState, useEffect, useContext, useReducer, and custom hooks. Build real-world examples.', 'labs', 'Programming', 'approved', '00000000-0000-0000-0000-000000000000', 72, 2),
('Python Programming Essentials', 'Complete Python programming guide from basics to advanced topics. Covers data structures, OOP, file handling, and popular libraries.', 'notes', 'Programming', 'approved', '00000000-0000-0000-0000-000000000000', 64, 4),

-- Database Resources
('SQL Database Design', 'Comprehensive guide to relational database design, normalization, indexing, query optimization, and best practices for scalable databases.', 'notes', 'Database', 'approved', '00000000-0000-0000-0000-000000000000', 47, 2),
('MongoDB NoSQL Lab', 'Hands-on lab with MongoDB covering document modeling, CRUD operations, aggregation pipeline, indexing, and replication.', 'labs', 'Database', 'approved', '00000000-0000-0000-0000-000000000000', 39, 3),
('Database Performance Tuning', 'Advanced presentation on database optimization techniques, query analysis, index strategies, and caching mechanisms.', 'presentations', 'Database', 'approved', '00000000-0000-0000-0000-000000000000', 33, 1),

-- Security Resources
('Cybersecurity Fundamentals', 'Introduction to cybersecurity concepts including encryption, authentication, authorization, common vulnerabilities, and security best practices.', 'notes', 'Security', 'approved', '00000000-0000-0000-0000-000000000000', 51, 2),
('Web Application Security Lab', 'Practical lab covering OWASP Top 10 vulnerabilities, SQL injection, XSS, CSRF, and secure coding practices.', 'labs', 'Security', 'approved', '00000000-0000-0000-0000-000000000000', 44, 3),
('Network Security Essentials', 'Comprehensive presentation on network security, firewalls, VPNs, intrusion detection, and security protocols.', 'presentations', 'Security', 'approved', '00000000-0000-0000-0000-000000000000', 37, 1),

-- Networking Resources
('Computer Networks Basics', 'Complete guide to networking fundamentals including OSI model, TCP/IP, routing, switching, and network protocols.', 'notes', 'Networking', 'approved', '00000000-0000-0000-0000-000000000000', 42, 2),
('Network Configuration Lab', 'Hands-on lab for configuring routers, switches, VLANs, and troubleshooting network connectivity issues.', 'labs', 'Networking', 'approved', '00000000-0000-0000-0000-000000000000', 35, 1),

-- SDLC Resources
('Software Development Lifecycle', 'Comprehensive guide to SDLC phases, methodologies (Agile, Scrum, Waterfall), project management, and software engineering best practices.', 'notes', 'SDLC', 'approved', '00000000-0000-0000-0000-000000000000', 48, 3),
('Agile Scrum Framework', 'Detailed presentation on Agile principles, Scrum ceremonies, sprint planning, retrospectives, and team collaboration.', 'presentations', 'SDLC', 'approved', '00000000-0000-0000-0000-000000000000', 40, 2);

-- Sample Practice Problems
INSERT INTO public.practice_problems (title, description, difficulty, category, test_cases, submitted_by, status) VALUES
('Two Sum Problem', 'Given an array of integers and a target sum, find two numbers that add up to the target. Return their indices.', 'easy', 'Arrays', '{"test_cases": [{"input": "[2,7,11,15], target=9", "output": "[0,1]"}, {"input": "[3,2,4], target=6", "output": "[1,2]"}]}', '00000000-0000-0000-0000-000000000000', 'approved'),
('Binary Tree Level Order Traversal', 'Given a binary tree, return the level order traversal of its nodes values (from left to right, level by level).', 'medium', 'Trees', '{"test_cases": [{"input": "[3,9,20,null,null,15,7]", "output": "[[3],[9,20],[15,7]]"}]}', '00000000-0000-0000-0000-000000000000', 'approved'),
('Longest Palindromic Substring', 'Given a string, find the longest palindromic substring. You may assume maximum length of 1000.', 'medium', 'Strings', '{"test_cases": [{"input": "babad", "output": "bab or aba"}, {"input": "cbbd", "output": "bb"}]}', '00000000-0000-0000-0000-000000000000', 'approved'),
('Merge K Sorted Lists', 'Merge k sorted linked lists and return it as one sorted list. Analyze and describe its complexity.', 'hard', 'Linked Lists', '{"test_cases": [{"input": "[[1,4,5],[1,3,4],[2,6]]", "output": "[1,1,2,3,4,4,5,6]"}]}', '00000000-0000-0000-0000-000000000000', 'approved'),
('Valid Parentheses', 'Given a string containing just the characters (, ), {, }, [ and ], determine if the input string is valid.', 'easy', 'Stack', '{"test_cases": [{"input": "()", "output": "true"}, {"input": "()[]{}", "output": "true"}, {"input": "(]", "output": "false"}]}', '00000000-0000-0000-0000-000000000000', 'approved');

-- Sample Projects
INSERT INTO public.projects (title, description, tech_stack, difficulty, github_url, submitted_by, status) VALUES
('E-Commerce Platform', 'Full-stack e-commerce application with user authentication, product catalog, shopping cart, payment integration using Stripe, and order management system.', ARRAY['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Redux'], 'advanced', 'https://github.com/example/ecommerce', '00000000-0000-0000-0000-000000000000', 'approved'),
('Weather Dashboard App', 'Real-time weather application using OpenWeather API. Features include location search, current weather, 5-day forecast, and weather maps.', ARRAY['React', 'TypeScript', 'Tailwind CSS', 'OpenWeather API'], 'beginner', 'https://github.com/example/weather', '00000000-0000-0000-0000-000000000000', 'approved'),
('Task Management System', 'Collaborative task tracker with real-time updates, drag-and-drop interface, team collaboration, and progress tracking.', ARRAY['Vue.js', 'Firebase', 'TypeScript', 'Vuex'], 'intermediate', 'https://github.com/example/tasks', '00000000-0000-0000-0000-000000000000', 'approved'),
('Social Media Dashboard', 'Analytics dashboard for social media metrics with data visualization, user engagement tracking, and report generation.', ARRAY['React', 'D3.js', 'Node.js', 'PostgreSQL', 'Chart.js'], 'intermediate', 'https://github.com/example/social-dashboard', '00000000-0000-0000-0000-000000000000', 'approved'),
('Blog Platform with CMS', 'Full-featured blogging platform with content management system, markdown editor, SEO optimization, and comment system.', ARRAY['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'TailwindCSS'], 'advanced', 'https://github.com/example/blog-cms', '00000000-0000-0000-0000-000000000000', 'approved');

-- Sample Interview Questions
INSERT INTO public.interview_questions (question, answer, company, role, category, submitted_by, status) VALUES
('Explain the difference between var, let, and const in JavaScript', 'var is function-scoped and can be redeclared. let is block-scoped and cannot be redeclared. const is block-scoped, cannot be redeclared or reassigned. Use const by default, let when reassignment is needed, avoid var.', 'Google', 'Frontend Developer', 'JavaScript', '00000000-0000-0000-0000-000000000000', 'approved'),
('What is the CAP theorem in distributed systems?', 'CAP theorem states that a distributed system can only guarantee two of three properties: Consistency (all nodes see same data), Availability (system remains operational), Partition Tolerance (system continues despite network failures).', 'Amazon', 'Backend Engineer', 'System Design', '00000000-0000-0000-0000-000000000000', 'approved'),
('How would you optimize a slow SQL query?', 'Strategies include: adding appropriate indexes, analyzing query execution plan, avoiding SELECT *, using JOINs efficiently, limiting result sets, denormalizing when appropriate, caching frequently accessed data, and partitioning large tables.', 'Microsoft', 'Database Engineer', 'Database', '00000000-0000-0000-0000-000000000000', 'approved'),
('Explain React Hooks and their benefits', 'Hooks are functions that let you use state and lifecycle features in functional components. Benefits: simpler code, better code reuse through custom hooks, easier testing, no class confusion, and better performance optimization.', 'Meta', 'Frontend Developer', 'React', '00000000-0000-0000-0000-000000000000', 'approved'),
('What is Docker and why use it?', 'Docker is a containerization platform that packages applications with dependencies. Benefits: consistent environments, easy deployment, isolation, scalability, version control, and efficient resource usage compared to VMs.', 'Netflix', 'DevOps Engineer', 'DevOps', '00000000-0000-0000-0000-000000000000', 'approved');

-- Sample Job Postings
INSERT INTO public.job_postings (title, company, location, type, description, requirements, apply_url, submitted_by, status) VALUES
('Frontend Developer Intern', 'Tech Innovations Inc', 'Remote', 'internship', 'Join our team to build modern web applications using React and TypeScript. Work on real projects and learn from experienced developers.', ARRAY['React', 'JavaScript', 'HTML/CSS', 'Git', 'Problem-solving skills'], 'https://example.com/apply/frontend-intern', '00000000-0000-0000-0000-000000000000', 'approved'),
('Full Stack Developer', 'CloudTech Solutions', 'Bangalore, India', 'full-time', 'Build scalable web applications using modern technologies. Work with cross-functional teams to deliver high-quality software solutions.', ARRAY['Node.js', 'React', 'MongoDB', 'AWS', '3+ years experience', 'Agile methodology'], 'https://example.com/apply/fullstack', '00000000-0000-0000-0000-000000000000', 'approved'),
('DevOps Engineer', 'DataStream Ltd', 'Hybrid - Pune', 'full-time', 'Manage CI/CD pipelines, infrastructure automation, and cloud deployments. Ensure system reliability and performance.', ARRAY['Docker', 'Kubernetes', 'Jenkins', 'AWS/Azure', 'Linux', 'Python/Bash scripting'], 'https://example.com/apply/devops', '00000000-0000-0000-0000-000000000000', 'approved'),
('Machine Learning Intern', 'AI Research Labs', 'Remote', 'internship', 'Work on cutting-edge ML projects, develop models, and contribute to research initiatives. Great learning opportunity for aspiring data scientists.', ARRAY['Python', 'TensorFlow/PyTorch', 'Statistics', 'Data analysis', 'Academic background in CS/Math'], 'https://example.com/apply/ml-intern', '00000000-0000-0000-0000-000000000000', 'approved'),
('Backend Developer', 'FinTech Innovations', 'Mumbai, India', 'full-time', 'Design and develop robust backend systems for financial applications. Work with microservices architecture and ensure security compliance.', ARRAY['Java/Python', 'Spring Boot', 'PostgreSQL', 'Microservices', 'REST APIs', '2+ years experience'], 'https://example.com/apply/backend', '00000000-0000-0000-0000-000000000000', 'approved');
