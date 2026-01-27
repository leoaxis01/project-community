// Topic Categories for better organization
export const topicCategories = [
  {
    id: 'programming-fundamentals',
    name: '💻 Programming Fundamentals',
    description: 'Core programming concepts and problem-solving skills',
    topics: ['dsa', 'system-design']
  },
  {
    id: 'web-development',
    name: '🌐 Web Development',
    description: 'Frontend, backend, and full-stack web technologies',
    topics: ['frontend', 'backend', 'fullstack']
  },
  {
    id: 'mobile-development',
    name: '📱 Mobile Development',
    description: 'iOS, Android, and cross-platform mobile apps',
    topics: ['mobile']
  },
  {
    id: 'data-ai',
    name: '🤖 Data & AI',
    description: 'Data science, machine learning, and artificial intelligence',
    topics: ['ai-ml', 'data-science']
  },
  {
    id: 'infrastructure-cloud',
    name: '☁️ Infrastructure & Cloud',
    description: 'Cloud computing, DevOps, and system administration',
    topics: ['cloud-aws', 'devops', 'database']
  },
  {
    id: 'security-testing',
    name: '🔒 Security & Testing',
    description: 'Cybersecurity, quality assurance, and testing practices',
    topics: ['security', 'qa']
  },
  {
    id: 'design-ux',
    name: '🎨 Design & UX',
    description: 'User interface design, user experience, and visual design',
    topics: ['ui-ux']
  },
  {
    id: 'business-management',
    name: '📊 Business & Management',
    description: 'Product management, business analysis, and project leadership',
    topics: ['product-management', 'business-analysis', 'project-management', 'digital-marketing']
  },
  {
    id: 'emerging-tech',
    name: '🚀 Emerging Technologies',
    description: 'Blockchain, game development, and cutting-edge technologies',
    topics: ['blockchain', 'game-dev']
  }
]

// All topics with category assignments
export const topics = [
  // 💻 PROGRAMMING FUNDAMENTALS
  {
    id: 'dsa',
    name: 'DSA',
    description: 'Data structures, algorithms, problem solving',
    icon: '🧮',
    color: 'from-orange-500 to-red-500',
    roadmapUrl: 'https://roadmap.sh/datastructures-and-algorithms',
    category: 'programming-fundamentals',
    difficulty: 'intermediate',
    estimatedHours: 120
  },
  {
    id: 'system-design',
    name: 'System Design',
    description: 'Architecture, scalability, distributed systems',
    icon: '🏗️',
    color: 'from-slate-500 to-gray-500',
    roadmapUrl: 'https://roadmap.sh/system-design',
    category: 'programming-fundamentals',
    difficulty: 'advanced',
    estimatedHours: 80
  },
  {
    id: 'competitive-programming',
    name: 'Competitive Programming',
    description: 'Coding contests, algorithmic challenges, problem solving',
    icon: '🏆',
    color: 'from-yellow-500 to-orange-500',
    roadmapUrl: 'https://roadmap.sh/competitive-programming',
    category: 'programming-fundamentals',
    difficulty: 'advanced',
    estimatedHours: 200
  },

  // 🌐 WEB DEVELOPMENT
  {
    id: 'frontend',
    name: 'Frontend',
    description: 'React, Vue, Angular, modern web development',
    icon: '🎨',
    color: 'from-pink-500 to-rose-500',
    roadmapUrl: 'https://roadmap.sh/frontend',
    category: 'web-development',
    difficulty: 'beginner',
    estimatedHours: 100
  },
  {
    id: 'backend',
    name: 'Backend',
    description: 'Node.js, Python, Java, API development',
    icon: '⚡',
    color: 'from-emerald-500 to-green-500',
    roadmapUrl: 'https://roadmap.sh/backend',
    category: 'web-development',
    difficulty: 'intermediate',
    estimatedHours: 120
  },
  {
    id: 'fullstack',
    name: 'Full Stack',
    description: 'MERN, MEAN, complete web development',
    icon: '🚀',
    color: 'from-violet-500 to-purple-500',
    roadmapUrl: 'https://roadmap.sh/full-stack',
    category: 'web-development',
    difficulty: 'advanced',
    estimatedHours: 200
  },

  // 📱 MOBILE DEVELOPMENT
  {
    id: 'mobile',
    name: 'Mobile Dev',
    description: 'React Native, Flutter, iOS, Android',
    icon: '📱',
    color: 'from-blue-500 to-indigo-500',
    roadmapUrl: 'https://roadmap.sh/react-native',
    category: 'mobile-development',
    difficulty: 'intermediate',
    estimatedHours: 150
  },

  // 🤖 DATA & AI
  {
    id: 'ai-ml',
    name: 'AI & ML',
    description: 'Machine learning, deep learning, neural networks',
    icon: '🤖',
    color: 'from-purple-500 to-pink-500',
    roadmapUrl: 'https://roadmap.sh/ai-data-scientist',
    category: 'data-ai',
    difficulty: 'advanced',
    estimatedHours: 180
  },
  {
    id: 'data-science',
    name: 'Data Science',
    description: 'Python, R, data analysis, visualization',
    icon: '📊',
    color: 'from-teal-500 to-cyan-500',
    roadmapUrl: 'https://roadmap.sh/data-analyst',
    category: 'data-ai',
    difficulty: 'intermediate',
    estimatedHours: 140
  },

  // ☁️ INFRASTRUCTURE & CLOUD
  {
    id: 'cloud-aws',
    name: 'Cloud/AWS',
    description: 'Cloud computing, AWS services, serverless architecture',
    icon: '☁️',
    color: 'from-blue-500 to-cyan-500',
    roadmapUrl: 'https://roadmap.sh/aws',
    category: 'infrastructure-cloud',
    difficulty: 'intermediate',
    estimatedHours: 100
  },
  {
    id: 'devops',
    name: 'DevOps',
    description: 'CI/CD, Docker, Kubernetes, automation',
    icon: '⚙️',
    color: 'from-green-500 to-teal-500',
    roadmapUrl: 'https://roadmap.sh/devops',
    category: 'infrastructure-cloud',
    difficulty: 'advanced',
    estimatedHours: 160
  },
  {
    id: 'database',
    name: 'Database',
    description: 'SQL, NoSQL, database design, optimization',
    icon: '🗄️',
    color: 'from-indigo-500 to-blue-500',
    roadmapUrl: 'https://roadmap.sh/postgresql-dba',
    category: 'infrastructure-cloud',
    difficulty: 'intermediate',
    estimatedHours: 90
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    description: 'Container orchestration, microservices, scaling',
    icon: '⚓',
    color: 'from-blue-600 to-indigo-600',
    roadmapUrl: 'https://roadmap.sh/kubernetes',
    category: 'infrastructure-cloud',
    difficulty: 'advanced',
    estimatedHours: 80
  },

  // 🔒 SECURITY & TESTING
  {
    id: 'security',
    name: 'Cybersecurity',
    description: 'Ethical hacking, penetration testing, security',
    icon: '🔒',
    color: 'from-red-500 to-pink-500',
    roadmapUrl: 'https://roadmap.sh/cyber-security',
    category: 'security-testing',
    difficulty: 'advanced',
    estimatedHours: 120
  },
  {
    id: 'qa',
    name: 'QA/Testing',
    description: 'Test automation, quality assurance',
    icon: '✅',
    color: 'from-green-500 to-emerald-500',
    roadmapUrl: 'https://roadmap.sh/qa',
    category: 'security-testing',
    difficulty: 'intermediate',
    estimatedHours: 80
  },

  // 🎨 DESIGN & UX
  {
    id: 'ui-ux',
    name: 'UI/UX Design',
    description: 'Figma, user experience, design systems',
    icon: '🎨',
    color: 'from-pink-500 to-purple-500',
    roadmapUrl: 'https://roadmap.sh/ux-design',
    category: 'design-ux',
    difficulty: 'beginner',
    estimatedHours: 100
  },

  // 📊 BUSINESS & MANAGEMENT
  {
    id: 'product-management',
    name: 'Product Management',
    description: 'Product strategy, roadmaps, user research, metrics',
    icon: '📋',
    color: 'from-blue-600 to-purple-600',
    roadmapUrl: 'https://roadmap.sh/product-manager',
    category: 'business-management',
    difficulty: 'intermediate',
    estimatedHours: 90
  },
  {
    id: 'business-analysis',
    name: 'Business Analysis',
    description: 'Requirements gathering, process analysis, documentation',
    icon: '📊',
    color: 'from-emerald-600 to-teal-600',
    roadmapUrl: 'https://roadmap.sh/business-analyst',
    category: 'business-management',
    difficulty: 'beginner',
    estimatedHours: 70
  },
  {
    id: 'project-management',
    name: 'Project Management',
    description: 'Agile, Scrum, project planning, team leadership',
    icon: '📅',
    color: 'from-indigo-600 to-blue-600',
    roadmapUrl: 'https://roadmap.sh/project-manager',
    category: 'business-management',
    difficulty: 'beginner',
    estimatedHours: 60
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    description: 'SEO, SEM, social media, content marketing, analytics',
    icon: '📈',
    color: 'from-pink-600 to-rose-600',
    roadmapUrl: 'https://roadmap.sh/digital-marketing',
    category: 'business-management',
    difficulty: 'beginner',
    estimatedHours: 80
  },

  // 🚀 EMERGING TECHNOLOGIES
  {
    id: 'blockchain',
    name: 'Blockchain',
    description: 'Web3, Smart Contracts, Cryptocurrency',
    icon: '⛓️',
    color: 'from-amber-500 to-orange-500',
    roadmapUrl: 'https://roadmap.sh/blockchain',
    category: 'emerging-tech',
    difficulty: 'advanced',
    estimatedHours: 110
  },
  {
    id: 'game-dev',
    name: 'Game Dev',
    description: 'Unity, Unreal Engine, game design',
    icon: '🎮',
    color: 'from-purple-500 to-indigo-500',
    roadmapUrl: 'https://roadmap.sh/game-developer',
    category: 'emerging-tech',
    difficulty: 'intermediate',
    estimatedHours: 130
  }
]

// Helper function to get topics by category
export const getTopicsByCategory = (categoryId: string) => {
  return topics.filter(topic => topic.category === categoryId)
}

// Helper function to get category info
export const getCategoryById = (categoryId: string) => {
  return topicCategories.find(category => category.id === categoryId)
}

export const resourceTypes = [
  { 
    id: 'learn', 
    name: 'Learn', 
    icon: '📚', 
    description: 'Easy guides and explanations',
    color: 'from-blue-500 to-cyan-500',
    time: '10-15 min',
    contains: ['Notes', 'Articles', 'Slides', 'Images', 'Infographics', 'Tutorials', 'Videos']
  },
  { 
    id: 'practice', 
    name: 'Practice', 
    icon: '💪', 
    description: 'Hands-on exercises',
    color: 'from-green-500 to-emerald-500',
    time: '20-30 min',
    contains: ['Coding Exercises', 'Labs', 'Workshops', 'Step-by-step Tasks', 'Mini Challenges']
  },
  { 
    id: 'play', 
    name: 'Play', 
    icon: '🎮', 
    description: 'Games and quizzes',
    color: 'from-purple-500 to-pink-500',
    time: '10-20 min',
    contains: ['Interactive Games', 'Quizzes', 'Puzzles', 'Drag & Drop', 'Memory Games', 'Simulations']
  },
  { 
    id: 'build', 
    name: 'Build', 
    icon: '🚀', 
    description: 'Create projects',
    color: 'from-orange-500 to-red-500',
    time: '30-60 min',
    contains: ['Complete Projects', 'Portfolio Items', 'Real Apps', 'Deployable Code', 'GitHub Repos']
  },
  { 
    id: 'quick', 
    name: 'Quick Help', 
    icon: '⚡', 
    description: 'Fast answers when stuck',
    color: 'from-yellow-500 to-orange-500',
    time: '2-5 min',
    contains: ['Cheat Sheets', 'Code Snippets', 'Quick Fixes', 'Common Errors', 'FAQs', 'Syntax Help']
  }
]

// Detailed breakdown of what each type includes
export const resourceBreakdown = {
  learn: {
    name: '📚 Learn',
    purpose: 'Understand concepts and theory',
    formats: [
      { type: 'Notes', icon: '📝', example: 'React Hooks Explained' },
      { type: 'Articles', icon: '📄', example: 'Complete Guide to CSS Grid' },
      { type: 'Slides', icon: '📊', example: 'JavaScript Fundamentals Presentation' },
      { type: 'Images', icon: '🖼️', example: 'Database Schema Diagrams' },
      { type: 'Infographics', icon: '📈', example: 'Web Development Roadmap' },
      { type: 'Tutorials', icon: '📖', example: 'Step-by-step React Tutorial' },
      { type: 'Videos', icon: '🎥', example: 'Python Basics Video Series' }
    ]
  },
  practice: {
    name: '💪 Practice',
    purpose: 'Apply knowledge through hands-on work',
    formats: [
      { type: 'Coding Exercises', icon: '⌨️', example: 'Build a Calculator Function' },
      { type: 'Labs', icon: '🧪', example: 'Set up Docker Environment' },
      { type: 'Workshops', icon: '🛠️', example: 'API Integration Workshop' },
      { type: 'Step-by-step Tasks', icon: '📋', example: 'Deploy to AWS Step-by-step' },
      { type: 'Mini Challenges', icon: '🎯', example: 'Fix the Bug Challenge' }
    ]
  },
  play: {
    name: '🎮 Play',
    purpose: 'Learn through fun and interaction',
    formats: [
      { type: 'Interactive Games', icon: '🎮', example: 'CSS Flexbox Froggy' },
      { type: 'Quizzes', icon: '❓', example: 'JavaScript Knowledge Quiz' },
      { type: 'Puzzles', icon: '🧩', example: 'Algorithm Logic Puzzle' },
      { type: 'Drag & Drop', icon: '🖱️', example: 'Sort the Code Blocks' },
      { type: 'Memory Games', icon: '🧠', example: 'Match the Syntax' },
      { type: 'Simulations', icon: '🎭', example: 'Database Query Simulator' }
    ]
  },
  build: {
    name: '🚀 Build',
    purpose: 'Create real projects and portfolio items',
    formats: [
      { type: 'Complete Projects', icon: '🏗️', example: 'Full-stack Todo App' },
      { type: 'Portfolio Items', icon: '💼', example: 'Personal Website' },
      { type: 'Real Apps', icon: '📱', example: 'Weather Dashboard' },
      { type: 'Deployable Code', icon: '🌐', example: 'Live E-commerce Site' },
      { type: 'GitHub Repos', icon: '📦', example: 'Open Source Contribution' }
    ]
  },
  quick: {
    name: '⚡ Quick Help',
    purpose: 'Get instant answers and solutions',
    formats: [
      { type: 'Cheat Sheets', icon: '📄', example: 'Git Commands Cheat Sheet' },
      { type: 'Code Snippets', icon: '💾', example: 'React useEffect Examples' },
      { type: 'Quick Fixes', icon: '🔧', example: 'Common CSS Issues' },
      { type: 'Common Errors', icon: '🚨', example: 'JavaScript Error Solutions' },
      { type: 'FAQs', icon: '❓', example: 'Node.js Setup Questions' },
      { type: 'Syntax Help', icon: '📝', example: 'Python Syntax Quick Ref' }
    ]
  }
}

export const difficultyLevels = [
  { id: 'easy', name: 'Easy', color: 'bg-green-500' },
  { id: 'medium', name: 'Medium', color: 'bg-yellow-500' },
  { id: 'hard', name: 'Hard', color: 'bg-red-500' }
]

export const projectDifficulty = [
  { id: 'beginner', name: 'Beginner', color: 'bg-green-500' },
  { id: 'intermediate', name: 'Intermediate', color: 'bg-yellow-500' },
  { id: 'advanced', name: 'Advanced', color: 'bg-red-500' }
]
