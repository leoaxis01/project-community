// DSA Complete Learning Framework - Zero to Hero
// 📚 Learn → 💪 Practice → 🎮 Play → 🚀 Build → ⚡ Help

export const dsaCompleteFramework = {
  overview: {
    title: "DSA Mastery: Zero to Hero",
    duration: "4-6 months",
    description: "Complete Data Structures & Algorithms journey from absolute beginner to interview-ready expert",
    learningPath: "📚 Learn → 💪 Practice → 🎮 Play → 🚀 Build → ⚡ Help"
  },

  // PHASE 1: BEGINNER (Month 1-2)
  beginner: {
    title: "🌱 Foundation Phase",
    duration: "2 months",
    goal: "Understand basic concepts and simple problem-solving",
    
    // 📚 LEARN THE CONCEPT
    learn: {
      topics: [
        {
          name: "What is DSA?",
          aiPrompt: "Explain Data Structures and Algorithms to a complete beginner using simple analogies. Compare it to organizing a library or cooking recipes.",
          tools: {
            content: "ChatGPT + Notion AI",
            visuals: "Canva AI + Excalidraw",
            presentation: "Gamma"
          },
          deliverables: [
            "📝 Simple explanation with real-world analogies",
            "🖼️ Visual infographic showing DSA importance",
            "📊 Interactive presentation on 'Why DSA Matters'",
            "🎥 5-minute explainer video script"
          ]
        },
        {
          name: "Arrays & Strings",
          aiPrompt: "Create beginner-friendly content about arrays and strings. Use analogies like 'arrays are like parking lots' and 'strings are like sentences'.",
          tools: {
            content: "Claude AI + Notion",
            visuals: "Miro + Canva",
            interactive: "H5P"
          },
          deliverables: [
            "📚 Complete guide with examples",
            "🎨 Visual diagrams showing array operations",
            "📋 Cheat sheet with common operations",
            "🔄 Interactive array visualization"
          ]
        },
        {
          name: "Basic Algorithms",
          aiPrompt: "Explain searching and sorting algorithms using everyday examples. Linear search = looking through a book page by page, binary search = using dictionary.",
          deliverables: [
            "📖 Step-by-step algorithm explanations",
            "🎬 Algorithm animation descriptions",
            "📊 Comparison chart of algorithms",
            "💡 When to use which algorithm guide"
          ]
        }
      ]
    },

    // 💪 PRACTICE IT
    practice: {
      platform: "Replit + CodePen",
      exercises: [
        {
          name: "Array Basics Lab",
          description: "Interactive coding exercises for array operations",
          aiPrompt: "Create 10 beginner array exercises with step-by-step solutions. Include: find max, reverse array, sum elements, etc.",
          tools: "Replit + GitHub Copilot",
          deliverables: [
            "🧪 Interactive Replit workspace",
            "📝 Exercise descriptions with hints",
            "✅ Auto-graded test cases",
            "🎯 Progress tracking system"
          ]
        },
        {
          name: "String Manipulation Workshop",
          description: "Hands-on string processing exercises",
          exercises: [
            "Reverse a string",
            "Check if palindrome",
            "Count vowels and consonants",
            "Find longest word",
            "Remove duplicates"
          ]
        },
        {
          name: "Simple Sorting Lab",
          description: "Implement bubble sort and selection sort",
          focus: "Understanding the logic, not optimization"
        }
      ]
    },

    // 🎮 PLAY WITH IT
    play: {
      games: [
        {
          name: "Array Adventure Game",
          description: "RPG-style game where players navigate through arrays",
          tool: "H5P + Scratch concepts",
          aiPrompt: "Design a simple game where players move through an array to collect items. Each move teaches array indexing.",
          features: [
            "🎮 Character moves through array positions",
            "🏆 Collect items by accessing correct indices",
            "⭐ Level up by solving array puzzles",
            "🎯 Boss battles with sorting challenges"
          ]
        },
        {
          name: "Sorting Race",
          description: "Visual sorting competition game",
          features: [
            "🏁 Race to sort arrays fastest",
            "👀 Watch algorithms compete visually",
            "🎲 Random array generation",
            "🏆 Leaderboard for best times"
          ]
        },
        {
          name: "Algorithm Memory Match",
          description: "Memory card game with algorithm concepts",
          pairs: [
            "Linear Search ↔ O(n)",
            "Binary Search ↔ O(log n)",
            "Bubble Sort ↔ O(n²)",
            "Quick Sort ↔ O(n log n)"
          ]
        }
      ],
      quizzes: [
        {
          name: "DSA Fundamentals Quiz",
          tool: "Kahoot + ChatGPT",
          aiPrompt: "Create 20 multiple-choice questions about basic DSA concepts with explanations",
          categories: [
            "Array operations (5 questions)",
            "String methods (5 questions)", 
            "Basic algorithms (5 questions)",
            "Time complexity basics (5 questions)"
          ]
        }
      ]
    },

    // 🚀 BUILD SOMETHING
    build: {
      projects: [
        {
          name: "Personal Library Organizer",
          description: "Simple app to organize books using arrays",
          tech: "HTML/CSS/JavaScript",
          platform: "CodePen + Netlify",
          features: [
            "📚 Add/remove books from array",
            "🔍 Search books by title/author",
            "📊 Sort books alphabetically",
            "💾 Save to localStorage"
          ],
          aiPrompt: "Create a complete project specification for a book organizer that teaches array operations",
          deliverables: [
            "📋 Project requirements document",
            "🎨 UI mockup using Figma",
            "💻 Starter code template",
            "📖 Step-by-step build guide",
            "🚀 Deployment instructions"
          ]
        },
        {
          name: "Simple Calculator",
          description: "Calculator that demonstrates string parsing and basic algorithms",
          features: [
            "➕ Basic arithmetic operations",
            "📝 Expression parsing using strings",
            "🧮 History using arrays",
            "🎨 Clean, responsive UI"
          ]
        }
      ]
    },

    // ⚡ GET HELP WHEN STUCK
    help: {
      resources: [
        {
          name: "DSA Beginner FAQ",
          tool: "ChatGPT + Notion",
          aiPrompt: "Create comprehensive FAQ for DSA beginners with common questions and detailed answers",
          sections: [
            "🤔 Conceptual Questions",
            "💻 Coding Problems", 
            "🐛 Common Errors",
            "📚 Learning Resources",
            "🎯 Study Tips"
          ]
        },
        {
          name: "Error Debugging Guide",
          description: "Common beginner mistakes and solutions",
          format: "Interactive troubleshooting flowchart"
        },
        {
          name: "Quick Reference Cards",
          tool: "Canva AI",
          content: [
            "Array methods cheat sheet",
            "String operations reference",
            "Big O notation basics",
            "Common algorithm patterns"
          ]
        }
      ]
    }
  },

  // PHASE 2: INTERMEDIATE (Month 3-4)
  intermediate: {
    title: "🚀 Growth Phase",
    duration: "2 months",
    goal: "Master complex data structures and problem-solving patterns",

    learn: {
      topics: [
        {
          name: "Advanced Data Structures",
          subtopics: [
            "Linked Lists (Singly, Doubly, Circular)",
            "Stacks and Queues",
            "Trees (Binary, BST, AVL)",
            "Graphs (Directed, Undirected)",
            "Hash Tables and Maps"
          ],
          aiPrompt: "Create comprehensive guides for each data structure with real-world analogies, visual representations, and implementation details"
        },
        {
          name: "Algorithm Patterns",
          subtopics: [
            "Two Pointers Technique",
            "Sliding Window",
            "Divide and Conquer",
            "Dynamic Programming Basics",
            "Greedy Algorithms"
          ]
        },
        {
          name: "Time & Space Complexity",
          focus: "Deep understanding of Big O analysis"
        }
      ]
    },

    practice: {
      platform: "LeetCode + Replit + HackerRank",
      exercises: [
        {
          name: "Linked List Mastery",
          problems: [
            "Reverse Linked List",
            "Detect Cycle",
            "Merge Two Sorted Lists",
            "Remove Nth Node",
            "Add Two Numbers"
          ]
        },
        {
          name: "Tree Traversal Workshop",
          problems: [
            "Inorder/Preorder/Postorder Traversal",
            "Level Order Traversal",
            "Maximum Depth",
            "Validate BST",
            "Lowest Common Ancestor"
          ]
        },
        {
          name: "Dynamic Programming Introduction",
          problems: [
            "Fibonacci Sequence",
            "Climbing Stairs",
            "House Robber",
            "Coin Change",
            "Longest Common Subsequence"
          ]
        }
      ]
    },

    play: {
      games: [
        {
          name: "Tree Builder Simulator",
          description: "Visual tree construction and traversal game",
          features: [
            "🌳 Drag-drop tree building",
            "🚶 Animated traversals",
            "🎯 Traversal challenges",
            "🏆 Speed building contests"
          ]
        },
        {
          name: "Graph Explorer",
          description: "Adventure game through graph structures",
          features: [
            "🗺️ Navigate through graph nodes",
            "🔍 Find shortest paths",
            "🌉 Bridge and cycle detection",
            "👑 Graph coloring puzzles"
          ]
        },
        {
          name: "Algorithm Racing Championship",
          description: "Competitive programming simulator",
          features: [
            "⏱️ Timed coding challenges",
            "🏁 Algorithm efficiency races",
            "📊 Performance analytics",
            "🎖️ Achievement system"
          ]
        }
      ]
    },

    build: {
      projects: [
        {
          name: "Social Network Analyzer",
          description: "Graph-based social network with friend recommendations",
          tech: "JavaScript + D3.js for visualization",
          features: [
            "👥 User connections (graph)",
            "🔍 Friend recommendations (graph algorithms)",
            "📊 Network analysis and metrics",
            "🎨 Interactive graph visualization"
          ]
        },
        {
          name: "File System Explorer",
          description: "Tree-based file system with search and navigation",
          features: [
            "📁 Hierarchical file structure (tree)",
            "🔍 File search (tree traversal)",
            "📊 Storage analytics",
            "🗂️ File operations (CRUD)"
          ]
        },
        {
          name: "Task Scheduler App",
          description: "Priority queue-based task management",
          features: [
            "📋 Task prioritization (heap)",
            "⏰ Deadline management",
            "📈 Productivity analytics",
            "🔔 Smart notifications"
          ]
        }
      ]
    },

    help: {
      resources: [
        {
          name: "Algorithm Pattern Guide",
          description: "Comprehensive guide to recognizing and applying algorithm patterns",
          sections: [
            "🎯 Pattern Recognition",
            "🔄 Template Solutions",
            "📝 Practice Problems by Pattern",
            "🧠 Problem-Solving Strategies"
          ]
        },
        {
          name: "Debugging Complex Algorithms",
          tools: ["Step-by-step debugging guide", "Common pitfalls", "Testing strategies"]
        }
      ]
    }
  },

  // PHASE 3: ADVANCED (Month 5-6)
  advanced: {
    title: "🏆 Mastery Phase",
    duration: "2 months",
    goal: "Interview-ready expert with system design knowledge",

    learn: {
      topics: [
        {
          name: "Advanced Algorithms",
          subtopics: [
            "Advanced Dynamic Programming",
            "Graph Algorithms (Dijkstra, Floyd-Warshall)",
            "String Algorithms (KMP, Rabin-Karp)",
            "Advanced Tree Structures (Trie, Segment Tree)",
            "Network Flow Algorithms"
          ]
        },
        {
          name: "System Design Fundamentals",
          subtopics: [
            "Scalability Concepts",
            "Database Design",
            "Caching Strategies",
            "Load Balancing",
            "Microservices Architecture"
          ]
        },
        {
          name: "Interview Preparation",
          focus: "FAANG-level problem solving and communication"
        }
      ]
    },

    practice: {
      platform: "LeetCode Hard + System Design Practice",
      exercises: [
        {
          name: "FAANG Interview Prep",
          problems: [
            "Hard LeetCode problems",
            "System design scenarios",
            "Behavioral question practice",
            "Code review exercises",
            "Optimization challenges"
          ]
        },
        {
          name: "Competitive Programming",
          platforms: ["Codeforces", "AtCoder", "TopCoder"],
          focus: "Contest-style problem solving"
        }
      ]
    },

    play: {
      games: [
        {
          name: "Algorithm Optimization Challenge",
          description: "Optimize algorithms for maximum efficiency",
          features: [
            "⚡ Performance benchmarking",
            "🎯 Memory usage optimization",
            "🏁 Speed competitions",
            "📊 Complexity analysis tools"
          ]
        },
        {
          name: "System Design Simulator",
          description: "Build and scale virtual systems",
          features: [
            "🏗️ Architecture design challenges",
            "📈 Load testing simulations",
            "💰 Cost optimization games",
            "🔧 Failure handling scenarios"
          ]
        }
      ]
    },

    build: {
      projects: [
        {
          name: "Distributed Cache System",
          description: "Build a Redis-like caching system",
          tech: "Node.js + Docker",
          features: [
            "🗄️ In-memory data storage",
            "⚡ Fast key-value operations",
            "🔄 Cache eviction policies",
            "📊 Performance monitoring",
            "🌐 Distributed architecture"
          ]
        },
        {
          name: "Search Engine Core",
          description: "Mini search engine with indexing and ranking",
          features: [
            "📚 Document indexing (Trie)",
            "🔍 Full-text search",
            "📊 Relevance ranking",
            "⚡ Query optimization",
            "📈 Analytics dashboard"
          ]
        },
        {
          name: "Real-time Chat System",
          description: "Scalable messaging platform",
          features: [
            "💬 Real-time messaging",
            "👥 Group chat management",
            "📁 File sharing",
            "🔍 Message search",
            "📊 System monitoring"
          ]
        }
      ]
    },

    help: {
      resources: [
        {
          name: "Interview Success Guide",
          sections: [
            "🎯 Problem-solving framework",
            "💬 Communication strategies",
            "🧠 Thinking out loud techniques",
            "⏰ Time management in interviews",
            "❓ Questions to ask interviewers"
          ]
        },
        {
          name: "System Design Cheat Sheet",
          content: [
            "Common architecture patterns",
            "Scalability calculations",
            "Database selection guide",
            "Caching strategies",
            "Monitoring and alerting"
          ]
        }
      ]
    }
  },

  // AI CONTENT GENERATION PROMPTS
  aiPrompts: {
    learn: {
      beginner: "Explain [DSA_TOPIC] to someone who has never programmed before. Use simple analogies from daily life, avoid technical jargon, and include visual descriptions that can be turned into diagrams.",
      intermediate: "Create a comprehensive guide on [DSA_TOPIC] including implementation details, time/space complexity analysis, common use cases, and practice problems with solutions.",
      advanced: "Develop an expert-level analysis of [DSA_TOPIC] covering optimization techniques, edge cases, real-world applications, and interview-level problem variations."
    },
    practice: {
      exercises: "Generate 10 coding exercises for [DSA_TOPIC] with varying difficulty levels. Include problem statement, input/output examples, hints, and complete solutions with explanations.",
      labs: "Design a hands-on lab for [DSA_TOPIC] that includes setup instructions, step-by-step exercises, and real-world applications.",
      challenges: "Create competitive programming style problems for [DSA_TOPIC] with multiple test cases and optimal solution approaches."
    },
    play: {
      games: "Design an interactive game that teaches [DSA_TOPIC] concepts. Include game mechanics, scoring system, and progressive difficulty levels.",
      quizzes: "Create 20 multiple-choice questions about [DSA_TOPIC] with detailed explanations for each answer option.",
      simulations: "Develop an interactive simulation for [DSA_TOPIC] that visualizes the algorithm/data structure in action."
    },
    build: {
      projects: "Design a complete project that demonstrates [DSA_TOPIC] in a real-world application. Include project requirements, technical specifications, implementation guide, and deployment instructions.",
      portfolio: "Create a portfolio-worthy project using [DSA_TOPIC] that showcases both technical skills and practical application.",
      enterprise: "Design an enterprise-level system that heavily utilizes [DSA_TOPIC] with scalability, performance, and maintainability considerations."
    },
    help: {
      faq: "Generate the top 15 most common questions beginners ask about [DSA_TOPIC] with detailed, easy-to-understand answers.",
      debugging: "Create a comprehensive debugging guide for [DSA_TOPIC] including common errors, their causes, and step-by-step solutions.",
      reference: "Design a quick reference guide for [DSA_TOPIC] with syntax, examples, time complexities, and common patterns."
    }
  },

  // TOOLS AND PLATFORMS
  toolsUsed: {
    contentCreation: [
      "ChatGPT - Content generation and explanations",
      "Claude AI - Technical documentation",
      "Notion AI - Structured learning materials",
      "Gamma - Interactive presentations"
    ],
    visualization: [
      "Canva AI - Infographics and diagrams",
      "Excalidraw - Technical diagrams",
      "Miro - Mind maps and flowcharts",
      "Figma - UI/UX design for projects"
    ],
    coding: [
      "Replit - Interactive coding exercises",
      "CodePen - Frontend demonstrations",
      "GitHub Codespaces - Full development environment",
      "Stackblitz - Web-based IDE"
    ],
    gamification: [
      "H5P - Interactive content",
      "Kahoot - Quizzes and competitions",
      "Scratch - Visual programming concepts",
      "Custom HTML5 games - Advanced interactions"
    ],
    deployment: [
      "Vercel - Project hosting",
      "Netlify - Static site deployment",
      "Railway - Full-stack applications",
      "GitHub Pages - Portfolio hosting"
    ]
  },

  // SUCCESS METRICS
  successMetrics: {
    beginner: [
      "Can implement basic array and string operations",
      "Understands time complexity basics (O(1), O(n), O(n²))",
      "Solves 20+ easy LeetCode problems",
      "Completes 2 beginner projects"
    ],
    intermediate: [
      "Masters linked lists, trees, and graphs",
      "Recognizes and applies algorithm patterns",
      "Solves 50+ medium LeetCode problems",
      "Builds 3 intermediate projects with complex data structures"
    ],
    advanced: [
      "Handles hard algorithmic problems confidently",
      "Designs scalable systems using appropriate data structures",
      "Passes technical interviews at top companies",
      "Contributes to open-source projects with optimized algorithms"
    ]
  }
}

export default dsaCompleteFramework