// DSA Resources - Clean, Structured Content
// Beginner to Advanced Learning Materials

export const dsaResources = {
  
  // Resource Categories
  categories: {
    notes: {
      name: 'Study Notes',
      description: 'Comprehensive written materials and explanations',
      icon: '📚'
    },
    labs: {
      name: 'Coding Labs',
      description: 'Hands-on programming exercises and practice',
      icon: '💻'
    },
    games: {
      name: 'Interactive Games',
      description: 'Fun learning games and visualizations',
      icon: '🎮'
    },
    projects: {
      name: 'Real Projects',
      description: 'Build actual applications using DSA concepts',
      icon: '🚀'
    },
    help: {
      name: 'Quick Reference',
      description: 'Cheat sheets, templates, and quick help',
      icon: '⚡'
    }
  },

  // Learning Levels
  levels: {
    beginner: {
      name: 'Beginner Level',
      description: 'Start your DSA journey with fundamentals',
      duration: '2-3 months',
      prerequisites: 'Basic programming knowledge',
      topics: [
        {
          id: 'arrays-strings',
          title: 'Arrays & Strings',
          description: 'Master the building blocks of data structures',
          duration: '2 weeks',
          difficulty: 'Easy',
          importance: 'Essential foundation for all other topics',
          
          resources: {
            notes: [
              {
                title: 'Array Fundamentals',
                description: 'What are arrays, indexing, and basic operations',
                duration: '30 min',
                format: 'PDF + Interactive examples'
              },
              {
                title: 'String Processing',
                description: 'String manipulation, patterns, and algorithms',
                duration: '45 min',
                format: 'Markdown with code examples'
              },
              {
                title: 'Time & Space Complexity',
                description: 'Big O notation for arrays and strings',
                duration: '20 min',
                format: 'Visual guide with charts'
              }
            ],
            
            labs: [
              {
                title: 'Array Manipulation Lab',
                description: 'Practice basic array operations',
                exercises: 15,
                difficulty: 'Easy',
                platform: 'Interactive coding environment'
              },
              {
                title: 'String Algorithms Lab',
                description: 'Implement common string algorithms',
                exercises: 12,
                difficulty: 'Easy to Medium',
                platform: 'Code editor with auto-grading'
              }
            ],
            
            games: [
              {
                title: 'Array Explorer',
                description: 'Navigate through arrays to collect items',
                type: 'Interactive visualization',
                concepts: ['Indexing', 'Traversal', 'Search']
              },
              {
                title: 'String Detective',
                description: 'Solve mysteries using string operations',
                type: 'Problem-solving game',
                concepts: ['Pattern matching', 'Substring search']
              }
            ],
            
            projects: [
              {
                title: 'Contact Manager',
                description: 'Build a simple contact management system',
                technologies: ['HTML', 'CSS', 'JavaScript'],
                concepts: ['Array operations', 'Search', 'Sort'],
                duration: '3-4 hours'
              },
              {
                title: 'Text Analyzer',
                description: 'Analyze text files for patterns and statistics',
                technologies: ['Python', 'File I/O'],
                concepts: ['String processing', 'Frequency counting'],
                duration: '2-3 hours'
              }
            ],
            
            help: [
              {
                title: 'Array Quick Reference',
                description: 'Common array methods and their time complexity',
                format: 'Cheat sheet'
              },
              {
                title: 'String Methods Guide',
                description: 'Essential string operations with examples',
                format: 'Reference card'
              },
              {
                title: 'Common Mistakes',
                description: 'Typical errors and how to avoid them',
                format: 'Troubleshooting guide'
              }
            ]
          }
        },
        
        {
          id: 'sorting-searching',
          title: 'Sorting & Searching',
          description: 'Learn fundamental algorithms for organizing and finding data',
          duration: '3 weeks',
          difficulty: 'Easy to Medium',
          importance: 'Core algorithms used everywhere',
          
          resources: {
            notes: [
              {
                title: 'Sorting Algorithms Overview',
                description: 'Bubble, Selection, Insertion, and Merge Sort',
                duration: '60 min',
                format: 'Interactive tutorial with animations'
              },
              {
                title: 'Searching Techniques',
                description: 'Linear and Binary Search with optimizations',
                duration: '40 min',
                format: 'Step-by-step guide with examples'
              }
            ],
            
            labs: [
              {
                title: 'Sorting Implementation Lab',
                description: 'Implement and compare sorting algorithms',
                exercises: 8,
                difficulty: 'Medium',
                platform: 'Performance testing environment'
              },
              {
                title: 'Search Optimization Lab',
                description: 'Practice different search techniques',
                exercises: 10,
                difficulty: 'Easy to Medium',
                platform: 'Interactive coding challenges'
              }
            ],
            
            games: [
              {
                title: 'Sorting Race',
                description: 'Race against time to sort arrays efficiently',
                type: 'Speed challenge',
                concepts: ['Algorithm efficiency', 'Performance comparison']
              },
              {
                title: 'Binary Search Master',
                description: 'Find targets in sorted arrays quickly',
                type: 'Precision game',
                concepts: ['Divide and conquer', 'Logarithmic search']
              }
            ],
            
            projects: [
              {
                title: 'Student Grade System',
                description: 'Sort and search student records efficiently',
                technologies: ['Java', 'Data structures'],
                concepts: ['Custom sorting', 'Multi-field search'],
                duration: '4-5 hours'
              },
              {
                title: 'Library Management',
                description: 'Organize and find books using various algorithms',
                technologies: ['Python', 'Database'],
                concepts: ['Sorting by multiple criteria', 'Efficient search'],
                duration: '5-6 hours'
              }
            ],
            
            help: [
              {
                title: 'Algorithm Complexity Chart',
                description: 'Time and space complexity of common algorithms',
                format: 'Visual comparison table'
              },
              {
                title: 'When to Use Which Algorithm',
                description: 'Decision guide for algorithm selection',
                format: 'Flowchart guide'
              }
            ]
          }
        }
      ]
    },
    
    intermediate: {
      name: 'Intermediate Level',
      description: 'Build strong foundations with advanced data structures',
      duration: '3-4 months',
      prerequisites: 'Completed beginner level or equivalent knowledge',
      topics: [
        {
          id: 'linked-lists',
          title: 'Linked Lists',
          description: 'Dynamic data structures with flexible memory allocation',
          duration: '2 weeks',
          difficulty: 'Medium',
          importance: 'Foundation for many advanced data structures',
          
          resources: {
            notes: [
              {
                title: 'Linked List Fundamentals',
                description: 'Singly, doubly, and circular linked lists',
                duration: '50 min',
                format: 'Interactive diagrams and code examples'
              },
              {
                title: 'Advanced Operations',
                description: 'Reversal, merging, and cycle detection',
                duration: '40 min',
                format: 'Step-by-step algorithms with visualizations'
              }
            ],
            
            labs: [
              {
                title: 'Linked List Implementation',
                description: 'Build linked lists from scratch',
                exercises: 12,
                difficulty: 'Medium',
                platform: 'Memory visualization tool'
              },
              {
                title: 'Advanced List Problems',
                description: 'Solve complex linked list challenges',
                exercises: 15,
                difficulty: 'Medium to Hard',
                platform: 'LeetCode-style problems'
              }
            ],
            
            games: [
              {
                title: 'Chain Builder',
                description: 'Connect nodes to build efficient linked structures',
                type: 'Construction game',
                concepts: ['Pointer manipulation', 'Memory management']
              },
              {
                title: 'Cycle Detective',
                description: 'Find cycles in linked structures',
                type: 'Detective game',
                concepts: ['Floyd\'s algorithm', 'Two-pointer technique']
              }
            ],
            
            projects: [
              {
                title: 'Music Playlist Manager',
                description: 'Create a dynamic playlist with linked list operations',
                technologies: ['C++', 'Audio libraries'],
                concepts: ['Dynamic insertion', 'Traversal', 'Memory management'],
                duration: '6-8 hours'
              },
              {
                title: 'Browser History System',
                description: 'Implement browser back/forward functionality',
                technologies: ['JavaScript', 'Web APIs'],
                concepts: ['Doubly linked lists', 'Navigation'],
                duration: '4-5 hours'
              }
            ],
            
            help: [
              {
                title: 'Pointer Manipulation Guide',
                description: 'Common patterns for working with pointers',
                format: 'Code templates and examples'
              },
              {
                title: 'Memory Management Tips',
                description: 'Avoid memory leaks and dangling pointers',
                format: 'Best practices guide'
              }
            ]
          }
        },
        
        {
          id: 'stacks-queues',
          title: 'Stacks & Queues',
          description: 'LIFO and FIFO data structures for specialized operations',
          duration: '2 weeks',
          difficulty: 'Medium',
          importance: 'Essential for many algorithms and system design',
          
          resources: {
            notes: [
              {
                title: 'Stack Operations & Applications',
                description: 'Push, pop, peek operations and real-world uses',
                duration: '35 min',
                format: 'Interactive examples with call stack visualization'
              },
              {
                title: 'Queue Variants & Implementation',
                description: 'Simple, circular, priority, and deque structures',
                duration: '45 min',
                format: 'Comparative analysis with animations'
              }
            ],
            
            labs: [
              {
                title: 'Stack Implementation Lab',
                description: 'Build stacks using arrays and linked lists',
                exercises: 10,
                difficulty: 'Medium',
                platform: 'Multi-language support'
              },
              {
                title: 'Queue Applications Lab',
                description: 'Solve problems using different queue types',
                exercises: 12,
                difficulty: 'Medium',
                platform: 'Real-world scenario simulations'
              }
            ],
            
            games: [
              {
                title: 'Stack Master',
                description: 'Balance operations to maintain stack integrity',
                type: 'Strategy game',
                concepts: ['LIFO operations', 'Stack overflow prevention']
              },
              {
                title: 'Queue Simulator',
                description: 'Manage queues in various scenarios',
                type: 'Management simulation',
                concepts: ['FIFO operations', 'Priority handling']
              }
            ],
            
            projects: [
              {
                title: 'Expression Evaluator',
                description: 'Build a calculator that handles complex expressions',
                technologies: ['Python', 'Parsing libraries'],
                concepts: ['Infix to postfix', 'Expression evaluation'],
                duration: '5-6 hours'
              },
              {
                title: 'Task Scheduler',
                description: 'Create a priority-based task management system',
                technologies: ['Java', 'GUI framework'],
                concepts: ['Priority queues', 'Scheduling algorithms'],
                duration: '7-8 hours'
              }
            ],
            
            help: [
              {
                title: 'Stack vs Queue Decision Guide',
                description: 'When to use stacks vs queues',
                format: 'Decision tree with examples'
              },
              {
                title: 'Implementation Patterns',
                description: 'Common implementation techniques',
                format: 'Code templates and best practices'
              }
            ]
          }
        }
      ]
    },
    
    advanced: {
      name: 'Advanced Level',
      description: 'Master complex algorithms and data structures',
      duration: '4-6 months',
      prerequisites: 'Strong foundation in intermediate topics',
      topics: [
        {
          id: 'graphs',
          title: 'Graphs & Graph Algorithms',
          description: 'Complex networks and advanced traversal algorithms',
          duration: '4 weeks',
          difficulty: 'Hard',
          importance: 'Critical for system design and complex problem solving',
          
          resources: {
            notes: [
              {
                title: 'Graph Theory Fundamentals',
                description: 'Vertices, edges, directed/undirected graphs',
                duration: '60 min',
                format: 'Mathematical foundations with visual proofs'
              },
              {
                title: 'Graph Algorithms Deep Dive',
                description: 'DFS, BFS, Dijkstra, Floyd-Warshall, MST',
                duration: '90 min',
                format: 'Algorithm analysis with complexity proofs'
              }
            ],
            
            labs: [
              {
                title: 'Graph Implementation Lab',
                description: 'Build graphs using adjacency lists and matrices',
                exercises: 15,
                difficulty: 'Hard',
                platform: 'Graph visualization tools'
              },
              {
                title: 'Advanced Graph Problems',
                description: 'Solve complex graph-based challenges',
                exercises: 20,
                difficulty: 'Hard',
                platform: 'Competitive programming environment'
              }
            ],
            
            games: [
              {
                title: 'Network Builder',
                description: 'Design efficient networks with optimal connections',
                type: 'Strategy simulation',
                concepts: ['Minimum spanning trees', 'Network optimization']
              },
              {
                title: 'Path Finder Challenge',
                description: 'Find optimal paths in complex networks',
                type: 'Puzzle game',
                concepts: ['Shortest path algorithms', 'Heuristic search']
              }
            ],
            
            projects: [
              {
                title: 'Social Network Analyzer',
                description: 'Analyze relationships and influence in social networks',
                technologies: ['Python', 'NetworkX', 'Data visualization'],
                concepts: ['Graph traversal', 'Centrality measures', 'Community detection'],
                duration: '10-12 hours'
              },
              {
                title: 'Route Planning System',
                description: 'Build a GPS-like route planning application',
                technologies: ['Java', 'Maps API', 'Graph databases'],
                concepts: ['Shortest path', 'Real-time updates', 'Traffic optimization'],
                duration: '15-20 hours'
              }
            ],
            
            help: [
              {
                title: 'Graph Algorithm Selection Guide',
                description: 'Choose the right algorithm for your problem',
                format: 'Decision matrix with use cases'
              },
              {
                title: 'Performance Optimization Tips',
                description: 'Optimize graph algorithms for large datasets',
                format: 'Advanced techniques and trade-offs'
              }
            ]
          }
        },
        
        {
          id: 'dynamic-programming',
          title: 'Dynamic Programming',
          description: 'Optimize recursive solutions through memoization and tabulation',
          duration: '4 weeks',
          difficulty: 'Hard',
          importance: 'Essential for optimization problems and interviews',
          
          resources: {
            notes: [
              {
                title: 'DP Fundamentals & Patterns',
                description: 'Overlapping subproblems and optimal substructure',
                duration: '75 min',
                format: 'Pattern recognition with detailed examples'
              },
              {
                title: 'Advanced DP Techniques',
                description: 'State space optimization and multi-dimensional DP',
                duration: '90 min',
                format: 'Complex problem breakdowns with solutions'
              }
            ],
            
            labs: [
              {
                title: 'Classic DP Problems',
                description: 'Master fundamental DP patterns',
                exercises: 25,
                difficulty: 'Hard',
                platform: 'Progressive difficulty with hints'
              },
              {
                title: 'DP Optimization Lab',
                description: 'Optimize space and time complexity',
                exercises: 15,
                difficulty: 'Expert',
                platform: 'Performance analysis tools'
              }
            ],
            
            games: [
              {
                title: 'DP Puzzle Master',
                description: 'Solve optimization puzzles using DP techniques',
                type: 'Logic puzzle',
                concepts: ['State transitions', 'Optimal decisions']
              },
              {
                title: 'Resource Optimizer',
                description: 'Optimize resource allocation in various scenarios',
                type: 'Strategy game',
                concepts: ['Multi-stage decision making', 'Trade-offs']
              }
            ],
            
            projects: [
              {
                title: 'Stock Trading Optimizer',
                description: 'Maximize profit from stock trading with constraints',
                technologies: ['Python', 'Financial APIs', 'Data analysis'],
                concepts: ['State machines', 'Constraint optimization'],
                duration: '12-15 hours'
              },
              {
                title: 'Game AI with DP',
                description: 'Create intelligent game AI using dynamic programming',
                technologies: ['C++', 'Game engine', 'AI algorithms'],
                concepts: ['Minimax with memoization', 'Game tree optimization'],
                duration: '20-25 hours'
              }
            ],
            
            help: [
              {
                title: 'DP Pattern Recognition',
                description: 'Identify when and how to apply DP',
                format: 'Pattern catalog with examples'
              },
              {
                title: 'State Design Templates',
                description: 'Common state representations and transitions',
                format: 'Reusable code templates'
              }
            ]
          }
        }
      ]
    }
  }
}

export default dsaResources