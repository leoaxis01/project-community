// 🎯 DSA COMPLETE CONTENT - Enhanced with Syllabus & Interactive Labs
// Content Types: Syllabus, Notes, Quizzes, Games, Slides, Labs, Help
// Student-friendly with real examples and stories

export const dsaCompleteContent = {
  
  // 📋 COMPREHENSIVE SYLLABUS (Table of Contents)
  syllabus: {
    beginner: {
      title: "Beginner Level - Foundation Building",
      duration: "2-3 months",
      description: "Master the fundamentals with real-world examples and hands-on practice",
      topics: [
        {
          id: "complexity-basics",
          name: "Complexity Basics (Big-O)",
          subtopics: ["Time complexity", "Space complexity", "Input constraints", "Performance analysis"],
          realWorldExample: "Like estimating how long it takes to find a book in a library",
          estimatedHours: 8
        },
        {
          id: "arrays",
          name: "Arrays",
          subtopics: ["Traversal", "Prefix sums", "Two pointers", "Sliding window (fixed)"],
          realWorldExample: "Managing your Netflix watchlist or Instagram feed",
          estimatedHours: 12
        },
        {
          id: "strings",
          name: "Strings",
          subtopics: ["Palindrome detection", "Frequency counting", "Pattern matching"],
          realWorldExample: "Text processing like Google search or spell checkers",
          estimatedHours: 10
        },
        {
          id: "basic-sorting",
          name: "Basic Sorting",
          subtopics: ["Selection sort", "Insertion sort", "Bubble sort", "Built-in sort (O(n log n))"],
          realWorldExample: "Organizing your music playlist or contact list",
          estimatedHours: 8
        },
        {
          id: "searching",
          name: "Searching",
          subtopics: ["Linear search", "Binary search (basic template)"],
          realWorldExample: "Finding a word in dictionary or searching in phone book",
          estimatedHours: 6
        },
        {
          id: "recursion-fundamentals",
          name: "Recursion Fundamentals",
          subtopics: ["Base case", "Call stack", "Simple recursion problems"],
          realWorldExample: "Like Russian dolls or calculating compound interest",
          estimatedHours: 10
        },
        {
          id: "basic-math",
          name: "Basic Math Utilities",
          subtopics: ["GCD/LCM", "Prime check", "Modulo basics"],
          realWorldExample: "Cryptography, scheduling, and everyday calculations",
          estimatedHours: 6
        }
      ],
      totalHours: 60,
      prerequisites: "Basic programming knowledge in any language"
    },
    
    intermediate: {
      title: "Intermediate Level - Building Expertise",
      duration: "3-4 months", 
      description: "Advanced data structures and algorithmic thinking",
      topics: [
        {
          id: "hashing",
          name: "Hashing",
          subtopics: ["HashMap/HashSet patterns", "Frequency counting", "Last seen tracking", "Grouping"],
          realWorldExample: "Database indexing, caching systems like Redis",
          estimatedHours: 12
        },
        {
          id: "linked-lists",
          name: "Linked Lists",
          subtopics: ["Reverse", "Find middle", "Cycle detection", "Merge operations"],
          realWorldExample: "Browser history, music playlists, blockchain",
          estimatedHours: 15
        },
        {
          id: "stacks",
          name: "Stacks",
          subtopics: ["Valid parentheses", "Next greater element", "Expression evaluation"],
          realWorldExample: "Undo operations, function call stack, browser back button",
          estimatedHours: 10
        },
        {
          id: "queues-deque",
          name: "Queues & Deque",
          subtopics: ["BFS support", "Sliding window with deque", "Priority systems"],
          realWorldExample: "Print queue, customer service, task scheduling",
          estimatedHours: 12
        },
        {
          id: "trees",
          name: "Trees",
          subtopics: ["DFS traversals", "Level order", "Height", "Diameter", "LCA"],
          realWorldExample: "File systems, organization charts, decision trees",
          estimatedHours: 18
        },
        {
          id: "heaps",
          name: "Heaps / Priority Queue",
          subtopics: ["Top K problems", "Kth element", "Merge K lists"],
          realWorldExample: "Hospital emergency room, CPU scheduling, trending topics",
          estimatedHours: 12
        },
        {
          id: "graphs-basic",
          name: "Graphs Basics",
          subtopics: ["BFS/DFS", "Connected components", "Bipartite graphs"],
          realWorldExample: "Social networks, GPS navigation, network topology",
          estimatedHours: 15
        },
        {
          id: "greedy-basic",
          name: "Greedy Basics",
          subtopics: ["Interval scheduling", "Activity selection", "Greedy choice"],
          realWorldExample: "Meeting scheduling, resource allocation, coin change",
          estimatedHours: 10
        },
        {
          id: "dp-basic",
          name: "DP Basics",
          subtopics: ["Memoization", "Tabulation", "1D DP problems"],
          realWorldExample: "Fibonacci, climbing stairs, stock trading",
          estimatedHours: 16
        }
      ],
      totalHours: 120,
      prerequisites: "Completion of Beginner level or equivalent experience"
    },
    
    advanced: {
      title: "Advanced Level - Mastery & Optimization",
      duration: "4-6 months",
      description: "Complex algorithms and advanced problem-solving techniques",
      topics: [
        {
          id: "dp-core",
          name: "Dynamic Programming (Core)",
          subtopics: ["1D & 2D DP", "Knapsack family", "LIS (O(n log n))", "DP on trees"],
          realWorldExample: "Resource optimization, game strategies, bioinformatics",
          estimatedHours: 25
        },
        {
          id: "graph-algorithms",
          name: "Graph Algorithms (Core)",
          subtopics: ["Dijkstra", "Bellman-Ford", "MST (Kruskal/Prim)", "Union-Find", "Topological sort", "SCC"],
          realWorldExample: "GPS shortest path, network design, dependency resolution",
          estimatedHours: 30
        },
        {
          id: "advanced-structures",
          name: "Advanced Data Structures",
          subtopics: ["Trie (strings)", "Segment tree", "Fenwick tree", "Range queries"],
          realWorldExample: "Autocomplete, range analytics, database queries",
          estimatedHours: 20
        },
        {
          id: "backtracking",
          name: "Backtracking",
          subtopics: ["Subsets", "Permutations", "Combinations", "N-Queens", "Sudoku solver"],
          realWorldExample: "Puzzle solving, constraint satisfaction, AI game playing",
          estimatedHours: 18
        },
        {
          id: "advanced-greedy",
          name: "Advanced Greedy",
          subtopics: ["Proof intuition", "Exchange arguments", "Optimization problems"],
          realWorldExample: "Network optimization, resource scheduling, algorithmic trading",
          estimatedHours: 15
        }
      ],
      totalHours: 108,
      prerequisites: "Completion of Intermediate level and strong problem-solving skills"
    }
  },
  
  // 📚 BEGINNER LEVEL CONTENT
  beginner: {
    
    // Arrays & Strings Topic
    arraysStrings: {
      id: 'arrays-strings',
      title: 'Arrays & Strings',
      description: 'Master the building blocks of programming',
      
      // 📚 Study Notes
      notes: [
        {
          id: 'array-fundamentals',
          title: 'Array Fundamentals',
          duration: '45 min',
          difficulty: 'Beginner',
          content: {
            introduction: 'Arrays are like parking lots with numbered spaces. Each space can hold one piece of data, and you can find any item instantly if you know its position.',
            
            keyPoints: [
              'Arrays store multiple items in a single variable',
              'Each item has an index (position) starting from 0',
              'You can access any item directly using its index',
              'Arrays have a fixed size in most programming languages'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Netflix Watchlist',
                explanation: 'Your Netflix queue is an array where each movie has a position. Movie at index 0 is next to watch.',
                code: 'let watchlist = ["Stranger Things", "The Office", "Breaking Bad"];'
              },
              {
                scenario: 'Instagram Feed',
                explanation: 'Your Instagram feed is an array of posts. Each post has a position in your timeline.',
                code: 'let feed = [post1, post2, post3, post4];'
              }
            ],
            
            commonOperations: [
              {
                name: 'Access Element',
                description: 'Get an item at a specific position',
                example: 'array[2] // Gets the 3rd item',
                timeComplexity: 'O(1) - Instant access'
              },
              {
                name: 'Add Element',
                description: 'Add a new item to the end',
                example: 'array.push("new item")',
                timeComplexity: 'O(1) - Very fast'
              },
              {
                name: 'Find Element',
                description: 'Search for an item in the array',
                example: 'array.indexOf("search item")',
                timeComplexity: 'O(n) - May take time'
              }
            ]
          }
        },
        {
          id: 'string-processing',
          title: 'String Processing Mastery',
          duration: '40 min',
          difficulty: 'Beginner',
          content: {
            introduction: 'Strings are sequences of characters. Think of them as arrays of letters that you can manipulate, search through, and transform.',
            
            keyPoints: [
              'Strings are immutable in most languages - you create new ones instead of changing existing ones',
              'Each character has an index position, just like arrays',
              'String operations are fundamental in text processing and data manipulation',
              'Pattern matching and string algorithms are crucial for many applications'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Search Engine',
                explanation: 'Google searches through billions of web pages by matching your search terms with text content.',
                code: 'if (pageContent.includes(searchTerm)) { showResult(page); }'
              },
              {
                scenario: 'Password Validation',
                explanation: 'Apps check if your password meets requirements by analyzing the string characters.',
                code: 'const hasUpperCase = password.match(/[A-Z]/); const hasNumber = password.match(/[0-9]/);'
              }
            ],
            
            commonOperations: [
              {
                name: 'String Length',
                description: 'Count characters in a string',
                example: '"hello".length // Returns 5',
                timeComplexity: 'O(1) - Instant'
              },
              {
                name: 'Substring',
                description: 'Extract part of a string',
                example: '"hello world".substring(0, 5) // "hello"',
                timeComplexity: 'O(k) - k is substring length'
              },
              {
                name: 'String Search',
                description: 'Find text within a string',
                example: '"hello world".indexOf("world") // Returns 6',
                timeComplexity: 'O(n*m) - n is string length, m is pattern length'
              }
            ]
          }
        }
      ],
      
      // 🎯 Interactive Quizzes
      quizzes: [
        {
          id: 'array-basics-quiz',
          title: 'Array Fundamentals Quiz',
          duration: '10 min',
          difficulty: 'Beginner',
          
          questions: [
            {
              id: 1,
              question: 'What is the index of the first element in an array?',
              options: ['1', '0', '-1', 'undefined'],
              correctAnswer: 1,
              explanation: 'Arrays use zero-based indexing, so the first element is at index 0.',
              points: 10
            },
            {
              id: 2,
              question: 'Which method adds an element to the END of an array?',
              options: ['unshift()', 'push()', 'pop()', 'shift()'],
              correctAnswer: 1,
              explanation: 'push() adds elements to the end of an array. unshift() adds to the beginning.',
              points: 10
            },
            {
              id: 3,
              question: 'What is the time complexity of accessing an array element by index?',
              options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'],
              correctAnswer: 1,
              explanation: 'Array access by index is O(1) - constant time, regardless of array size.',
              points: 15
            },
            {
              id: 4,
              question: 'How do you find the length of an array called "fruits"?',
              options: ['fruits.size', 'fruits.length', 'fruits.count', 'fruits.len'],
              correctAnswer: 1,
              explanation: 'The length property returns the number of elements in an array.',
              points: 10
            },
            {
              id: 5,
              question: 'Which method removes the LAST element from an array?',
              options: ['shift()', 'unshift()', 'push()', 'pop()'],
              correctAnswer: 3,
              explanation: 'pop() removes and returns the last element. shift() removes the first element.',
              points: 10
            }
          ],
          
          totalPoints: 55,
          passingScore: 40
        },
        {
          id: 'string-operations-quiz',
          title: 'String Operations Quiz',
          duration: '8 min',
          difficulty: 'Beginner',
          
          questions: [
            {
              id: 1,
              question: 'How do you get the length of a string "hello"?',
              options: ['"hello".size', '"hello".length', '"hello".count', '"hello".len'],
              correctAnswer: 1,
              explanation: 'The length property returns the number of characters in a string.',
              points: 10
            },
            {
              id: 2,
              question: 'Which method converts a string to lowercase?',
              options: ['toLowerCase()', 'toLower()', 'lower()', 'downCase()'],
              correctAnswer: 0,
              explanation: 'toLowerCase() converts all characters in a string to lowercase.',
              points: 10
            },
            {
              id: 3,
              question: 'What does "hello".charAt(1) return?',
              options: ['"h"', '"e"', '"l"', '"o"'],
              correctAnswer: 1,
              explanation: 'charAt(1) returns the character at index 1, which is "e" (remember zero-based indexing).',
              points: 15
            },
            {
              id: 4,
              question: 'How do you split "a,b,c" into an array?',
              options: ['"a,b,c".split(",")', '"a,b,c".divide(",")', '"a,b,c".break(",")', '"a,b,c".cut(",")'],
              correctAnswer: 0,
              explanation: 'split(",") divides the string at each comma and returns an array.',
              points: 15
            }
          ],
          
          totalPoints: 50,
          passingScore: 35
        }
      ],
      
      // 🎮 Interactive Games
      games: [
        {
          id: 'array-explorer',
          title: 'Array Explorer Adventure',
          duration: '20 min',
          difficulty: 'Beginner',
          
          gameData: {
            type: 'interactive-adventure',
            description: 'Navigate through arrays and solve challenges while learning array operations.',
            
            levels: [
              {
                level: 1,
                title: 'Treasure Hunt',
                scenario: 'You found a treasure map (array) with locations marked!',
                challenge: 'Find the treasure at position 2 in the array ["🗝️", "💎", "🏆", "⭐", "💰"]',
                correctAnswer: '🏆',
                explanation: 'Array index 2 contains the trophy! Remember, arrays start counting from 0.',
                points: 100
              },
              {
                level: 2,
                title: 'Array Detective',
                scenario: 'Help solve a mystery by analyzing the evidence array!',
                challenge: 'Count how many pieces of evidence we have: ["fingerprint", "DNA", "weapon", "witness"]',
                correctAnswer: '4',
                explanation: 'Use array.length to count elements. This array has 4 pieces of evidence.',
                points: 150
              },
              {
                level: 3,
                title: 'Array Organizer',
                scenario: 'The evidence room is messy! Help organize it.',
                challenge: 'Add "alibi" to the end of ["fingerprint", "DNA", "weapon"]',
                correctAnswer: '["fingerprint", "DNA", "weapon", "alibi"]',
                explanation: 'Use push() method to add elements to the end of an array.',
                points: 200
              }
            ]
          }
        },
        {
          id: 'string-master',
          title: 'String Master Challenge',
          duration: '15 min',
          difficulty: 'Beginner',
          
          gameData: {
            type: 'word-puzzle',
            description: 'Master string manipulation through fun word challenges and puzzles.',
            
            levels: [
              {
                level: 1,
                title: 'Secret Message Decoder',
                scenario: 'A secret message is written backwards! Decode it to save the day.',
                challenge: 'Reverse the string "olleh dlrow" to reveal the secret message',
                correctAnswer: 'hello world',
                explanation: 'Reverse strings by splitting into array, reversing, then joining back.',
                points: 100
              },
              {
                level: 2,
                title: 'Palindrome Detective',
                scenario: 'Find the hidden palindrome messages in ancient texts.',
                challenge: 'Is "racecar" a palindrome? (reads same forwards and backwards)',
                correctAnswer: 'yes',
                explanation: 'A palindrome reads the same in both directions. "racecar" = "racecar" reversed.',
                points: 150
              },
              {
                level: 3,
                title: 'Word Counter',
                scenario: 'Count the characters in the magic spell to cast it correctly.',
                challenge: 'How many characters are in "abracadabra"?',
                correctAnswer: '11',
                explanation: 'Use string.length to count characters. "abracadabra" has 11 characters.',
                points: 100
              }
            ]
          }
        }
      ],
      
      // 📊 Visual Slides
      slides: [
        {
          id: 'array-fundamentals-slides',
          title: 'Array Fundamentals Presentation',
          duration: '15 min',
          difficulty: 'Beginner',
          
          slideData: {
            totalSlides: 8,
            slides: [
              {
                id: 1,
                type: 'title',
                title: 'Arrays: Your Data Parking Lot',
                subtitle: 'Understanding the most fundamental data structure',
                visual: '🅿️'
              },
              {
                id: 2,
                type: 'concept',
                title: 'What is an Array?',
                content: 'An array is like a parking lot with numbered spaces',
                visual: '[🚗][🚙][🚐][⬜][🏎️]\n 0   1   2   3   4',
                keyPoint: 'Each item has a specific position (index)'
              },
              {
                id: 3,
                type: 'example',
                title: 'Real-World Example: Netflix Queue',
                content: 'Your Netflix watchlist is an array of movies',
                visual: '["Stranger Things", "The Office", "Breaking Bad"]\n       0              1            2',
                keyPoint: 'Index 0 is your next show to watch!'
              },
              {
                id: 4,
                type: 'operations',
                title: 'Common Array Operations',
                content: [
                  '🔍 Access: array[2] → Get item at position 2',
                  '➕ Add: array.push("new") → Add to end',
                  '❌ Remove: array.pop() → Remove from end',
                  '📏 Count: array.length → Get total items'
                ]
              },
              {
                id: 5,
                type: 'performance',
                title: 'Why Arrays are Fast',
                content: 'Direct access to any element',
                visual: 'array[999] → Instant access! ⚡',
                keyPoint: 'O(1) time complexity for access'
              },
              {
                id: 6,
                type: 'code',
                title: 'Array in Action',
                code: `let fruits = ["apple", "banana", "orange"];
console.log(fruits[0]); // "apple"
fruits.push("grape");   // Add to end
console.log(fruits.length); // 4`,
                keyPoint: 'Simple and powerful!'
              },
              {
                id: 7,
                type: 'applications',
                title: 'Where Arrays are Used',
                content: [
                  '📱 Instagram feed posts',
                  '🎵 Spotify playlist songs',
                  '🛒 Shopping cart items',
                  '📧 Email inbox messages',
                  '🎮 Game high scores'
                ]
              },
              {
                id: 8,
                type: 'summary',
                title: 'Array Mastery Unlocked! 🎉',
                content: 'You now understand the foundation of programming',
                keyPoint: 'Arrays are everywhere in software development'
              }
            ]
          }
        },
        {
          id: 'string-processing-slides',
          title: 'String Processing Essentials',
          duration: '12 min',
          difficulty: 'Beginner',
          
          slideData: {
            totalSlides: 6,
            slides: [
              {
                id: 1,
                type: 'title',
                title: 'Strings: Text Processing Power',
                subtitle: 'Master the art of working with text',
                visual: '📝'
              },
              {
                id: 2,
                type: 'concept',
                title: 'What is a String?',
                content: 'A string is a sequence of characters',
                visual: '"hello" → [h][e][l][l][o]\n           0  1  2  3  4',
                keyPoint: 'Each character has an index position'
              },
              {
                id: 3,
                type: 'operations',
                title: 'Essential String Methods',
                content: [
                  '📏 Length: "hello".length → 5',
                  '🔍 Find: "hello".indexOf("e") → 1',
                  '✂️ Cut: "hello".substring(1,4) → "ell"',
                  '🔄 Replace: "hello".replace("l","x") → "hexlo"'
                ]
              },
              {
                id: 4,
                type: 'example',
                title: 'Real Example: Search Engine',
                content: 'Google searches billions of pages for your text',
                visual: 'if (pageContent.includes(searchTerm)) {\n  showResult(page);\n}',
                keyPoint: 'String matching powers search!'
              },
              {
                id: 5,
                type: 'applications',
                title: 'String Processing Everywhere',
                content: [
                  '🔍 Google search matching',
                  '🔐 Password validation',
                  '📧 Email address checking',
                  '💬 Chat message filtering',
                  '📊 Data cleaning and analysis'
                ]
              },
              {
                id: 6,
                type: 'summary',
                title: 'String Master Achieved! 🎯',
                content: 'Text processing is now in your toolkit',
                keyPoint: 'Strings are the foundation of text-based applications'
              }
            ]
          }
        }
      ],
      
      // ⚡ Quick Help Resources
      help: [
        {
          id: 'array-cheat-sheet',
          title: 'Array Methods Cheat Sheet',
          type: 'reference',
          
          content: {
            commonMethods: [
              {
                method: 'array.push(item)',
                description: 'Add item to end of array',
                example: 'fruits.push("apple") // adds apple to end',
                complexity: 'O(1)'
              },
              {
                method: 'array.pop()',
                description: 'Remove and return last item',
                example: 'let last = fruits.pop() // removes last fruit',
                complexity: 'O(1)'
              },
              {
                method: 'array.length',
                description: 'Get number of items in array',
                example: 'console.log(fruits.length) // prints count',
                complexity: 'O(1)'
              },
              {
                method: 'array.indexOf(item)',
                description: 'Find position of item',
                example: 'let pos = fruits.indexOf("apple") // finds apple',
                complexity: 'O(n)'
              },
              {
                method: 'array.includes(item)',
                description: 'Check if item exists',
                example: 'if (fruits.includes("apple")) // checks for apple',
                complexity: 'O(n)'
              },
              {
                method: 'array.slice(start, end)',
                description: 'Extract portion of array',
                example: 'let subset = fruits.slice(1, 3) // gets items 1-2',
                complexity: 'O(k)'
              }
            ],
            
            commonMistakes: [
              {
                mistake: 'Using 1-based indexing',
                correction: 'Arrays start at index 0, not 1',
                example: 'array[0] is first item, not array[1]'
              },
              {
                mistake: 'Forgetting to check array length',
                correction: 'Always check if array is empty before accessing',
                example: 'if (array.length > 0) { // safe to access }'
              },
              {
                mistake: 'Modifying array while iterating',
                correction: 'Use methods like filter() or create a copy first',
                example: 'let filtered = array.filter(item => item !== "remove")'
              }
            ]
          }
        },
        {
          id: 'string-methods-reference',
          title: 'String Methods Reference',
          type: 'reference',
          
          content: {
            commonMethods: [
              {
                method: 'string.length',
                description: 'Get string length',
                example: '"hello".length // returns 5',
                complexity: 'O(1)'
              },
              {
                method: 'string.charAt(index)',
                description: 'Get character at position',
                example: '"hello".charAt(1) // returns "e"',
                complexity: 'O(1)'
              },
              {
                method: 'string.substring(start, end)',
                description: 'Extract part of string',
                example: '"hello".substring(1, 4) // returns "ell"',
                complexity: 'O(k)'
              },
              {
                method: 'string.toLowerCase()',
                description: 'Convert to lowercase',
                example: '"HELLO".toLowerCase() // returns "hello"',
                complexity: 'O(n)'
              },
              {
                method: 'string.split(separator)',
                description: 'Split string into array',
                example: '"a,b,c".split(",") // returns ["a", "b", "c"]',
                complexity: 'O(n)'
              },
              {
                method: 'string.replace(old, new)',
                description: 'Replace text in string',
                example: '"hello world".replace("world", "there") // "hello there"',
                complexity: 'O(n)'
              }
            ],
            
            commonMistakes: [
              {
                mistake: 'Trying to modify strings directly',
                correction: 'Strings are immutable - create new ones',
                example: 'let newStr = oldStr.replace("old", "new")'
              },
              {
                mistake: 'Forgetting case sensitivity',
                correction: 'Use toLowerCase() for case-insensitive comparisons',
                example: 'str1.toLowerCase() === str2.toLowerCase()'
              }
            ]
          }
        }
      ]
    },
    
    // Sorting & Searching Topic
    sortingSearching: {
      id: 'sorting-searching',
      title: 'Sorting & Searching',
      description: 'Learn fundamental algorithms',
      
      // 📚 Study Notes
      notes: [
        {
          id: 'sorting-fundamentals',
          title: 'Sorting Algorithms Explained',
          duration: '50 min',
          difficulty: 'Beginner',
          content: {
            introduction: 'Sorting is like organizing your bookshelf alphabetically or arranging playing cards by number. It makes finding things much easier and is fundamental to many other algorithms.',
            
            keyPoints: [
              'Sorting arranges data in a specific order (ascending or descending)',
              'Different algorithms have different time and space complexities',
              'Some algorithms work better on small datasets, others on large ones',
              'Stable sorting preserves the relative order of equal elements'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Google Search Results',
                explanation: 'Google sorts billions of web pages by relevance to show you the best results first.',
                code: 'searchResults.sort((a, b) => b.relevanceScore - a.relevanceScore);'
              },
              {
                scenario: 'E-commerce Product Listings',
                explanation: 'Amazon sorts products by price, rating, or popularity to help you find what you want.',
                code: 'products.sort((a, b) => a.price - b.price); // Sort by price low to high'
              }
            ],
            
            commonOperations: [
              {
                name: 'Bubble Sort',
                description: 'Compare adjacent elements and swap if needed',
                example: 'Simple but slow - O(n²) time complexity',
                timeComplexity: 'O(n²) - Good for learning, bad for large data'
              },
              {
                name: 'Quick Sort',
                description: 'Divide and conquer approach',
                example: 'Pick pivot, partition, sort recursively',
                timeComplexity: 'O(n log n) average - Very efficient'
              },
              {
                name: 'Merge Sort',
                description: 'Divide array, sort halves, merge back',
                example: 'Stable and consistent performance',
                timeComplexity: 'O(n log n) always - Predictable performance'
              }
            ]
          }
        }
      ],
      
      // 🎯 Interactive Quizzes
      quizzes: [
        {
          id: 'sorting-algorithms-quiz',
          title: 'Sorting Algorithms Quiz',
          duration: '12 min',
          difficulty: 'Beginner',
          
          questions: [
            {
              id: 1,
              question: 'Which sorting algorithm has the best average time complexity?',
              options: ['Bubble Sort', 'Quick Sort', 'Selection Sort', 'Insertion Sort'],
              correctAnswer: 1,
              explanation: 'Quick Sort has O(n log n) average time complexity, making it very efficient for most datasets.',
              points: 15
            },
            {
              id: 2,
              question: 'What is the time complexity of Bubble Sort in the worst case?',
              options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
              correctAnswer: 2,
              explanation: 'Bubble Sort has O(n²) worst-case time complexity because it may need to compare every element with every other element.',
              points: 15
            },
            {
              id: 3,
              question: 'Which algorithm is considered "stable"?',
              options: ['Quick Sort', 'Merge Sort', 'Heap Sort', 'Selection Sort'],
              correctAnswer: 1,
              explanation: 'Merge Sort is stable, meaning it preserves the relative order of equal elements.',
              points: 20
            }
          ],
          
          totalPoints: 50,
          passingScore: 35
        }
      ],
      
      // 🎮 Interactive Games
      games: [
        {
          id: 'sorting-race',
          title: 'Algorithm Speed Race',
          duration: '15 min',
          difficulty: 'Beginner',
          
          gameData: {
            type: 'performance-comparison',
            description: 'Race different sorting algorithms and see which one wins!',
            
            levels: [
              {
                level: 1,
                title: 'Small Array Race (100 items)',
                scenario: 'Sort 100 random numbers - which algorithm is fastest?',
                challenge: 'Choose the fastest algorithm for small datasets',
                correctAnswer: 'Quick Sort',
                explanation: 'Quick Sort wins with 0.1ms vs Bubble Sort\'s 0.5ms',
                points: 100
              },
              {
                level: 2,
                title: 'Large Array Challenge (10,000 items)',
                scenario: 'Now let\'s see what happens with 10,000 numbers!',
                challenge: 'Which algorithm handles large data best?',
                correctAnswer: 'Quick Sort',
                explanation: 'The difference is huge! Bubble Sort takes 2.5 seconds vs Quick Sort\'s 2ms',
                points: 200
              }
            ]
          }
        }
      ],
      
      // 📊 Visual Slides
      slides: [
        {
          id: 'sorting-comparison-slides',
          title: 'Sorting Algorithms Comparison',
          duration: '18 min',
          difficulty: 'Beginner',
          
          slideData: {
            totalSlides: 7,
            slides: [
              {
                id: 1,
                type: 'title',
                title: 'Sorting Algorithms: The Great Race',
                subtitle: 'Compare different ways to organize data',
                visual: '🏁'
              },
              {
                id: 2,
                type: 'concept',
                title: 'Why Sorting Matters',
                content: 'Sorting makes searching faster and data more organized',
                visual: 'Unsorted: [5,2,8,1,9] → Hard to find\nSorted: [1,2,5,8,9] → Easy to find!',
                keyPoint: 'Sorted data enables faster searches'
              },
              {
                id: 3,
                type: 'operations',
                title: 'Algorithm Comparison',
                content: [
                  '🐌 Bubble Sort: O(n²) - Slow but simple',
                  '⚡ Quick Sort: O(n log n) - Fast and popular',
                  '🔄 Merge Sort: O(n log n) - Stable and consistent',
                  '📊 Heap Sort: O(n log n) - Memory efficient'
                ]
              },
              {
                id: 4,
                type: 'example',
                title: 'Real-World Impact',
                content: 'Google sorts search results in milliseconds',
                visual: '1 billion results → sorted by relevance → top 10 shown',
                keyPoint: 'Efficient sorting enables real-time search'
              }
            ]
          }
        }
      ],
      
      // ⚡ Quick Help Resources
      help: [
        {
          id: 'sorting-complexity-guide',
          title: 'Sorting Algorithm Complexity Guide',
          type: 'reference',
          
          content: {
            commonMethods: [
              {
                method: 'Bubble Sort',
                description: 'Compare adjacent elements and swap',
                example: 'Simple nested loops - good for learning',
                complexity: 'O(n²)'
              },
              {
                method: 'Quick Sort',
                description: 'Divide and conquer with pivot',
                example: 'Most popular general-purpose algorithm',
                complexity: 'O(n log n) avg'
              },
              {
                method: 'Merge Sort',
                description: 'Divide, sort, and merge back',
                example: 'Stable and predictable performance',
                complexity: 'O(n log n) always'
              }
            ],
            
            commonMistakes: [
              {
                mistake: 'Using Bubble Sort for large datasets',
                correction: 'Use Quick Sort or Merge Sort for better performance',
                example: 'For 10,000+ items, avoid O(n²) algorithms'
              },
              {
                mistake: 'Not considering stability requirements',
                correction: 'Use stable sorts when order of equal elements matters',
                example: 'Merge Sort preserves original order of equal items'
              }
            ]
          }
        }
      ]
    }
  }
};