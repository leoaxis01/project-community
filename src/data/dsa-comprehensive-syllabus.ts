// 🎯 DSA COMPREHENSIVE SYLLABUS - COMPLETE IMPLEMENTATION
// Following the exact structure: Beginner → Intermediate → Advanced
// Content Types: Notes, Quizzes, Games, Slides, Help, Labs
// Student-friendly with real examples and interactive content

export const dsaComprehensiveSyllabus = {
  
  // Table of Contents (TOC)
  tableOfContents: {
    beginner: {
      title: "🟢 Beginner Level (Foundations)",
      goal: "Build logic, problem-solving mindset, and core data structures",
      duration: "2-3 months",
      topics: [
        "Programming Basics & Big-O",
        "Arrays & Strings", 
        "Linked Lists",
        "Stacks & Queues",
        "Basic Sorting & Searching",
        "Recursion Fundamentals"
      ]
    },
    intermediate: {
      title: "🟡 Intermediate Level (Problem Solving & Optimization)",
      goal: "Write efficient solutions and handle interview-level problems",
      duration: "3-4 months",
      topics: [
        "Advanced Linked Lists",
        "Hash Maps & Hash Sets",
        "Trees & Binary Trees",
        "Heaps & Priority Queues",
        "Graph Basics (BFS/DFS)",
        "Sliding Window & Two Pointers"
      ]
    },
    advanced: {
      title: "🔴 Advanced Level (Interview & Competitive Ready)",
      goal: "Master complex problems and optimization",
      duration: "4-6 months",
      topics: [
        "Dynamic Programming",
        "Advanced Graph Algorithms",
        "Advanced Data Structures",
        "Bit Manipulation",
        "System Design Basics"
      ]
    }
  },

  // 🟢 BEGINNER LEVEL CONTENT
  beginner: {
    
    // Programming Basics & Big-O
    programmingBasics: {
      id: 'programming-basics',
      title: 'Programming Basics & Big-O',
      description: 'Foundation concepts every programmer must know',
      
      notes: [
        {
          id: 'big-o-fundamentals',
          title: 'Big-O Notation: The Speed Limit of Code',
          difficulty: 'Beginner',
          content: {
            introduction: 'Imagine you\'re planning a road trip. Big-O notation is like knowing the speed limits on different roads - it tells you how fast your code will run as your data gets bigger.',
            
            keyPoints: [
              'Big-O measures how algorithm performance changes with input size',
              'O(1) = Instant (like looking up a phone number in contacts)',
              'O(n) = Linear (like reading every page in a book)',
              'O(n²) = Quadratic (like comparing every student with every other student)'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Finding Your Friend in a Crowd',
                explanation: 'O(n) - You might have to look at every person until you find them',
                code: 'for (let person of crowd) { if (person === friend) return person; }'
              },
              {
                scenario: 'Looking Up a Word in Dictionary',
                explanation: 'O(log n) - You can jump to middle, then half again (binary search)',
                code: 'Binary search: eliminate half the possibilities each time'
              },
              {
                scenario: 'Checking Every Pair of Students',
                explanation: 'O(n²) - For each student, check with every other student',
                code: 'for (let i = 0; i < students.length; i++) { for (let j = 0; j < students.length; j++) {...} }'
              }
            ]
          }
        }
      ],
      
      quizzes: [
        {
          id: 'big-o-quiz',
          title: 'Big-O Mastery Quiz',
          difficulty: 'Beginner',
          questions: [
            {
              id: 1,
              question: 'You need to find a specific book on a bookshelf by checking each book one by one. What\'s the time complexity?',
              options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
              correctAnswer: 1,
              explanation: 'This is O(n) because in the worst case, you might need to check every single book.',
              userInput: true
            },
            {
              id: 2,
              question: 'What does O(1) mean in simple terms?',
              options: ['Takes 1 second', 'Takes constant time regardless of input size', 'Only works with 1 item', 'Runs once'],
              correctAnswer: 1,
              explanation: 'O(1) means constant time - whether you have 10 items or 10 million, it takes the same time.',
              userInput: true
            },
            {
              id: 3,
              question: 'Which is faster for large datasets?',
              options: ['O(n)', 'O(log n)', 'O(n²)', 'O(2^n)'],
              correctAnswer: 1,
              explanation: 'O(log n) is much faster than O(n) for large datasets. It\'s like binary search vs linear search.',
              userInput: true
            },
            {
              id: 4,
              question: 'If an algorithm takes 1 second for 100 items and is O(n²), how long for 1000 items?',
              options: ['10 seconds', '100 seconds', '1000 seconds', '10000 seconds'],
              correctAnswer: 1,
              explanation: 'O(n²) means if input increases 10x (100→1000), time increases 100x (1→100 seconds).',
              userInput: true
            },
            {
              id: 5,
              question: 'What\'s the time complexity of accessing an array element by index?',
              options: ['O(n)', 'O(1)', 'O(log n)', 'O(n²)'],
              correctAnswer: 1,
              explanation: 'Array access by index is O(1) - instant access regardless of array size.',
              userInput: true
            }
          ]
        }
      ],

      slides: [
        {
          id: 'big-o-workflow-slides',
          title: 'Big-O Analysis Workflow',
          difficulty: 'Beginner',
          slideData: {
            totalSlides: 8,
            slides: [
              {
                id: 1,
                type: 'title',
                title: 'Big-O Analysis Workflow',
                subtitle: 'Step-by-step guide to analyzing algorithm complexity',
                visual: '⏱️'
              },
              {
                id: 2,
                type: 'workflow',
                title: 'Step 1: Identify the Input',
                content: 'What grows as the problem gets bigger?',
                visual: 'Input: Array of size n\n↓\nWhat happens as n increases?',
                keyPoint: 'Focus on the variable that can grow infinitely'
              },
              {
                id: 3,
                type: 'workflow',
                title: 'Step 2: Count Basic Operations',
                content: 'How many times does the core operation execute?',
                visual: 'for (let i = 0; i < n; i++) {\n  console.log(i); // ← This runs n times\n}',
                keyPoint: 'Count loops, comparisons, assignments'
              },
              {
                id: 4,
                type: 'workflow',
                title: 'Step 3: Express in Terms of n',
                content: 'Write the count as a function of input size',
                visual: 'Single loop: n operations\nNested loops: n × n = n² operations\nConstant work: 1 operation',
                keyPoint: 'Ignore constants, focus on growth pattern'
              },
              {
                id: 5,
                type: 'diagram',
                title: 'Big-O Growth Comparison',
                content: 'Visual comparison of different complexities',
                visual: 'O(1)     ────────────── (flat line)\nO(log n) ╱─────────────── (slow curve)\nO(n)     ╱──────────────── (straight line)\nO(n²)    ╱───────────────── (steep curve)',
                keyPoint: 'O(1) < O(log n) < O(n) < O(n²) < O(2^n)'
              },
              {
                id: 6,
                type: 'example',
                title: 'Real-World Example: Netflix Search',
                content: 'How Netflix finds your movie',
                visual: 'Linear Search: Check every movie O(n)\nBinary Search: Divide and conquer O(log n)\nDirect Access: Use index O(1)',
                keyPoint: 'Better algorithms = faster user experience'
              },
              {
                id: 7,
                type: 'practice',
                title: 'Quick Analysis Practice',
                content: 'Analyze this code snippet',
                visual: 'for (let i = 0; i < n; i++) {\n  for (let j = 0; j < n; j++) {\n    if (arr[i] === arr[j]) {\n      return true;\n    }\n  }\n}\n\nAnswer: O(n²) - nested loops',
                keyPoint: 'Practice makes perfect!'
              },
              {
                id: 8,
                type: 'summary',
                title: 'Big-O Mastery Achieved! 🎯',
                content: 'You can now analyze algorithm efficiency',
                keyPoint: 'Use this workflow for any algorithm analysis'
              }
            ]
          }
        }
      ],
      
      labs: [
        {
          id: 'complexity-analyzer',
          title: 'Code Complexity Analyzer Lab',
          difficulty: 'Beginner',
          description: 'Practice identifying time complexity in real code',
          steps: [
            {
              title: 'Analyze Simple Loop',
              instruction: 'Look at this code and determine its time complexity',
              code: `function printNumbers(n) {
  for (let i = 0; i < n; i++) {
    console.log(i);
  }
}`,
              question: 'What is the time complexity?',
              answer: 'O(n)',
              explanation: 'The loop runs n times, so it\'s O(n) - linear time.',
              task: 'Analyze the code and write the time complexity',
              solution: 'O(n) - The loop runs n times, making it linear time complexity.',
              requiresInput: true,
              inputType: 'text',
              inputPlaceholder: 'Enter the time complexity (e.g., O(n), O(1), O(n²))'
            },
            {
              title: 'Analyze Nested Loops',
              instruction: 'Now try this more complex example',
              code: `function printPairs(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      console.log(arr[i], arr[j]);
    }
  }
}`,
              question: 'What is the time complexity?',
              answer: 'O(n²)',
              explanation: 'Nested loops where both depend on input size = O(n²) quadratic time.',
              task: 'Analyze the nested loops and determine complexity',
              solution: 'O(n²) - Two nested loops both running n times = n × n = n²',
              requiresInput: true,
              inputType: 'text',
              inputPlaceholder: 'Enter the time complexity for nested loops'
            }
          ]
        }
      ]
    },

    // Arrays & Strings
    arraysStrings: {
      id: 'arrays-strings',
      title: 'Arrays & Strings',
      description: 'Master the building blocks of programming',
      
      notes: [
        {
          id: 'array-fundamentals',
          title: 'Arrays: Your Digital Toolbox',
          difficulty: 'Beginner',
          content: {
            introduction: 'Think of an array like a toolbox with numbered compartments. Each compartment (index) holds one tool (data), and you can grab any tool instantly if you know its compartment number.',
            
            keyPoints: [
              'Arrays store multiple items in numbered positions (indices)',
              'Index starts at 0, not 1 (like floor numbers in some buildings)',
              'You can access any item instantly using its index - O(1) time',
              'Perfect for storing lists of similar items'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Spotify Playlist',
                explanation: 'Your playlist is an array where each song has a position. Song at index 0 plays first.',
                code: 'let playlist = ["Bohemian Rhapsody", "Imagine", "Hotel California"];'
              },
              {
                scenario: 'Shopping Cart',
                explanation: 'Items in your cart are stored in an array, each with a position for easy access.',
                code: 'let cart = [{item: "laptop", price: 999}, {item: "mouse", price: 25}];'
              }
            ]
          }
        },
        {
          id: 'string-adventures',
          title: 'Strings: The Art of Text Magic',
          difficulty: 'Beginner',
          content: {
            introduction: 'Strings are like sentences made of individual letters. Each letter has a position, and you can manipulate, search, and transform text in amazing ways.',
            
            keyPoints: [
              'Strings are sequences of characters, each with an index position',
              'Strings are immutable - you create new ones instead of changing existing ones',
              'String operations power everything from search engines to chat apps',
              'Pattern matching and text processing are crucial programming skills'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Instagram Search',
                explanation: 'When you search for #coding, Instagram looks through millions of posts to find matching text.',
                code: 'if (post.caption.includes("#coding")) { showInResults(post); }'
              },
              {
                scenario: 'Email Validation',
                explanation: 'Apps check if your email is valid by analyzing the string pattern.',
                code: 'const isValid = email.includes("@") && email.includes(".");'
              }
            ]
          }
        }
      ],
      
      quizzes: [
        {
          id: 'array-mastery-quiz',
          title: 'Array Mastery Challenge',
          difficulty: 'Beginner',
          questions: [
            {
              id: 1,
              question: 'In the array ["apple", "banana", "cherry"], what is at index 1?',
              options: ['apple', 'banana', 'cherry', 'undefined'],
              correctAnswer: 1,
              explanation: 'Arrays use zero-based indexing, so index 1 is the second item: "banana".',
              userInput: true
            },
            {
              id: 2,
              question: 'What happens when you do arr.push("new item")?',
              options: ['Adds to beginning', 'Adds to end', 'Replaces first item', 'Creates new array'],
              correctAnswer: 1,
              explanation: 'push() adds the new item to the end of the array.',
              userInput: true
            },
            {
              id: 3,
              question: 'If you have an array with 1000 items, how long does it take to access item at index 500?',
              options: ['500 operations', '1000 operations', '1 operation (constant time)', 'Depends on the data'],
              correctAnswer: 2,
              explanation: 'Array access by index is O(1) - constant time, regardless of array size!',
              userInput: true
            },
            {
              id: 4,
              question: 'Which method removes the LAST element from an array?',
              options: ['shift()', 'unshift()', 'push()', 'pop()'],
              correctAnswer: 3,
              explanation: 'pop() removes and returns the last element. shift() removes the first element.',
              userInput: true
            },
            {
              id: 5,
              question: 'What does "hello".charAt(1) return?',
              options: ['"h"', '"e"', '"l"', '"o"'],
              correctAnswer: 1,
              explanation: 'charAt(1) returns the character at index 1, which is "e" (remember zero-based indexing).',
              userInput: true
            }
          ]
        }
      ],

      slides: [
        {
          id: 'array-operations-workflow',
          title: 'Array Operations Workflow',
          difficulty: 'Beginner',
          slideData: {
            totalSlides: 10,
            slides: [
              {
                id: 1,
                type: 'title',
                title: 'Array Operations Workflow',
                subtitle: 'Master the essential array operations',
                visual: '📊'
              },
              {
                id: 2,
                type: 'diagram',
                title: 'Array Structure Visualization',
                content: 'Understanding array memory layout',
                visual: 'Array: ["🍎", "🍌", "🍒", "🥝", "🍇"]\nIndex:   0     1     2     3     4\n\nMemory: [🍎][🍌][🍒][🥝][🍇]\n        ↑ Direct access to any element',
                keyPoint: 'Each element has a unique index starting from 0'
              },
              {
                id: 3,
                type: 'workflow',
                title: 'Access Operation: O(1)',
                content: 'Getting an element by index',
                visual: 'let fruit = fruits[2]; // Gets 🍒\n\nStep 1: Calculate memory address\nStep 2: Jump directly to location\nStep 3: Return the value\n\nTime: Instant! ⚡',
                keyPoint: 'Direct memory access makes this super fast'
              },
              {
                id: 4,
                type: 'workflow',
                title: 'Insert at End: O(1)',
                content: 'Adding elements with push()',
                visual: 'Before: ["🍎", "🍌", "🍒"]\nfruits.push("🥝");\nAfter:  ["🍎", "🍌", "🍒", "🥝"]\n\n✅ Fast: Just add to the end',
                keyPoint: 'Adding to end is efficient'
              },
              {
                id: 5,
                type: 'workflow',
                title: 'Insert at Beginning: O(n)',
                content: 'Adding elements with unshift()',
                visual: 'Before: ["🍌", "🍒", "🥝"]\nfruits.unshift("🍎");\n\nStep 1: Shift all elements right\n["_", "🍌", "🍒", "🥝"]\nStep 2: Insert new element\n["🍎", "🍌", "🍒", "🥝"]\n\n⚠️ Slow: Must move all elements',
                keyPoint: 'Shifting elements takes time'
              },
              {
                id: 6,
                type: 'workflow',
                title: 'Search Operation: O(n)',
                content: 'Finding an element with indexOf()',
                visual: 'fruits.indexOf("🍒");\n\nStep 1: Check index 0: "🍎" ❌\nStep 2: Check index 1: "🍌" ❌\nStep 3: Check index 2: "🍒" ✅\nReturn: 2\n\nWorst case: Check every element',
                keyPoint: 'May need to check every element'
              },
              {
                id: 7,
                type: 'diagram',
                title: 'String as Character Array',
                content: 'Strings work like arrays of characters',
                visual: 'String: "HELLO"\nIndex:   01234\n\nMemory: [H][E][L][L][O]\n        ↑ Each character has an index\n\n"HELLO"[1] → "E"',
                keyPoint: 'Strings are just arrays of characters'
              },
              {
                id: 8,
                type: 'workflow',
                title: 'String Operations Workflow',
                content: 'Common string manipulations',
                visual: 'let text = "Hello World";\n\n1. Length: text.length → 11\n2. Access: text[6] → "W"\n3. Slice: text.slice(0, 5) → "Hello"\n4. Split: text.split(" ") → ["Hello", "World"]',
                keyPoint: 'Strings have many useful methods'
              },
              {
                id: 9,
                type: 'practice',
                title: 'Performance Comparison',
                content: 'Choose the best operation for each task',
                visual: 'Task: Add 1000 items to a list\n\n❌ Bad: Use unshift() 1000 times\n   Time: O(n²) - very slow!\n\n✅ Good: Use push() 1000 times\n   Time: O(n) - much faster!\n\n🎯 Best: Create array with known size\n   Time: O(1) per item',
                keyPoint: 'Choose the right operation for better performance'
              },
              {
                id: 10,
                type: 'summary',
                title: 'Array & String Mastery! 🎉',
                content: 'You now understand the fundamentals',
                keyPoint: 'Arrays and strings are the building blocks of programming'
              }
            ]
          }
        }
      ],
      
      games: [
        {
          id: 'array-detective',
          title: 'Array Detective: Solve the Mystery',
          difficulty: 'Beginner',
          gameData: {
            type: 'interactive-story',
            description: 'Use your array skills to solve crimes and mysteries!',
            levels: [
              {
                level: 1,
                title: 'The Missing Evidence',
                scenario: 'Detective, we have evidence from a crime scene stored in an array. Help us analyze it!',
                challenge: 'The evidence array is ["fingerprint", "DNA", "weapon", "witness"]. What evidence is at position 2?',
                correctAnswer: 'weapon',
                explanation: 'Great detective work! Index 2 contains "weapon". Remember, arrays start counting from 0.',
                points: 100
              },
              {
                level: 2,
                title: 'The Suspect List',
                scenario: 'We need to add a new suspect to our list. The current suspects are in an array.',
                challenge: 'How do you add "John Doe" to the end of the suspects array?',
                correctAnswer: 'suspects.push("John Doe")',
                explanation: 'Perfect! push() adds new items to the end of an array.',
                points: 150
              }
            ]
          }
        }
      ],
      
      labs: [
        {
          id: 'array-manipulation-lab',
          title: 'Array Manipulation Workshop',
          difficulty: 'Beginner',
          description: 'Master array operations through hands-on practice',
          steps: [
            {
              title: 'Create Your First Array',
              instruction: 'Create an array of your top 3 favorite movies',
              code: 'let movies = ["Movie 1", "Movie 2", "Movie 3"];',
              task: 'Replace with your actual favorite movies',
              solution: 'Any array with 3 movie names',
              requiresInput: true,
              inputType: 'code',
              inputPlaceholder: 'let myMovies = ["Your Movie 1", "Your Movie 2", "Your Movie 3"];'
            },
            {
              title: 'Access and Modify',
              instruction: 'Access the second movie and change it to a different one',
              code: 'console.log(movies[1]); // Access second movie\nmovies[1] = "New Movie"; // Change it',
              task: 'Try accessing different positions',
              solution: 'Understanding index-based access',
              requiresInput: true,
              inputType: 'code',
              inputPlaceholder: 'console.log(myMovies[1]); myMovies[1] = "Different Movie";'
            },
            {
              title: 'Add and Remove',
              instruction: 'Add a movie to the end and remove the first one',
              code: 'movies.push("New Movie"); // Add to end\nmovies.shift(); // Remove first',
              task: 'Experiment with push, pop, shift, unshift',
              solution: 'Understanding array modification methods',
              requiresInput: true,
              inputType: 'code',
              inputPlaceholder: 'myMovies.push("Another Movie"); myMovies.pop();'
            }
          ]
        }
      ]
    },

    // Linked Lists
    linkedLists: {
      id: 'linked-lists',
      title: 'Linked Lists',
      description: 'Dynamic data structures that grow and shrink',
      
      notes: [
        {
          id: 'linked-list-story',
          title: 'Linked Lists: The Treasure Hunt Chain',
          difficulty: 'Beginner',
          content: {
            introduction: 'Imagine a treasure hunt where each clue leads to the next location. That\'s exactly how a linked list works - each piece of data points to the next piece, forming a chain.',
            
            keyPoints: [
              'Each node contains data and a pointer to the next node',
              'Unlike arrays, nodes can be anywhere in memory',
              'Great for inserting/deleting at the beginning - O(1) time',
              'Must traverse from start to reach any specific position - O(n) time'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Music Player Queue',
                explanation: 'Each song knows which song comes next. Easy to add songs or skip to the next one.',
                code: 'class Song { constructor(title) { this.title = title; this.next = null; } }'
              },
              {
                scenario: 'Browser History',
                explanation: 'Each page you visit links to the previous page, creating a chain of your browsing history.',
                code: 'class Page { constructor(url) { this.url = url; this.previous = null; } }'
              }
            ]
          }
        }
      ],

      quizzes: [
        {
          id: 'linked-list-fundamentals-quiz',
          title: 'Linked List Fundamentals Quiz',
          difficulty: 'Beginner',
          questions: [
            {
              id: 1,
              question: 'What is the main advantage of linked lists over arrays?',
              options: ['Faster access to elements', 'Dynamic size - can grow/shrink', 'Uses less memory', 'Easier to understand'],
              correctAnswer: 1,
              explanation: 'Linked lists can grow and shrink during runtime, while arrays have fixed size in many languages.',
              userInput: true
            },
            {
              id: 2,
              question: 'What is the time complexity of accessing the 5th element in a linked list?',
              options: ['O(1)', 'O(5)', 'O(n)', 'O(log n)'],
              correctAnswer: 2,
              explanation: 'You must traverse from the head node to reach any specific position, making it O(n).',
              userInput: true
            },
            {
              id: 3,
              question: 'What does each node in a linked list contain?',
              options: ['Only data', 'Only a pointer', 'Data and a pointer to next node', 'An index number'],
              correctAnswer: 2,
              explanation: 'Each node contains both data (the actual value) and a pointer/reference to the next node.',
              userInput: true
            },
            {
              id: 4,
              question: 'How do you add a new node at the beginning of a linked list?',
              options: ['Shift all nodes right', 'Create new node, point it to head, update head', 'Insert at index 0', 'Use push() method'],
              correctAnswer: 1,
              explanation: 'Create new node, set its next to current head, then update head to point to new node. O(1) operation!',
              userInput: true
            },
            {
              id: 5,
              question: 'In a music playlist implemented as a linked list, what happens when you skip to the next song?',
              options: ['Search through all songs', 'Follow the next pointer - O(1)', 'Reload the entire playlist', 'Sort the songs first'],
              correctAnswer: 1,
              explanation: 'Following the next pointer is instant O(1) operation - perfect for sequential access like playlists!',
              userInput: true
            }
          ]
        }
      ],

      slides: [
        {
          id: 'linked-list-visualization',
          title: 'Linked List Visualization & Operations',
          difficulty: 'Beginner',
          slideData: {
            totalSlides: 8,
            slides: [
              {
                id: 1,
                type: 'title',
                title: 'Linked List Visualization',
                subtitle: 'Understanding the chain structure',
                visual: '🔗'
              },
              {
                id: 2,
                type: 'diagram',
                title: 'Array vs Linked List Memory',
                content: 'How they differ in memory layout',
                visual: 'Array (Contiguous Memory):\n[A][B][C][D] ← All together\n\nLinked List (Scattered Memory):\n[A|→] ... [B|→] ... [C|→] ... [D|null]\n  ↑         ↑         ↑         ↑\n Addr1    Addr5    Addr3    Addr7',
                keyPoint: 'Arrays are together, linked lists are scattered'
              },
              {
                id: 3,
                type: 'workflow',
                title: 'Traversal Workflow',
                content: 'How to walk through a linked list',
                visual: 'Step 1: Start at head\ncurrent = head; // [A|→]\n\nStep 2: Move to next\ncurrent = current.next; // [B|→]\n\nStep 3: Continue until null\nwhile (current !== null) {\n  process(current.data);\n  current = current.next;\n}',
                keyPoint: 'Follow the pointers like breadcrumbs'
              },
              {
                id: 4,
                type: 'workflow',
                title: 'Insert at Beginning: O(1)',
                content: 'Adding a new head node',
                visual: 'Before: [A|→] → [B|→] → [C|null]\n         ↑ head\n\nStep 1: Create new node\nnewNode = [X|null]\n\nStep 2: Point new node to current head\nnewNode.next = head; // [X|→]\n\nStep 3: Update head\nhead = newNode;\n\nAfter: [X|→] → [A|→] → [B|→] → [C|null]\n        ↑ head',
                keyPoint: 'Just update a few pointers - very fast!'
              },
              {
                id: 5,
                type: 'workflow',
                title: 'Insert at End: O(n)',
                content: 'Adding to the tail',
                visual: 'Before: [A|→] → [B|→] → [C|null]\n\nStep 1: Traverse to end (O(n))\ncurrent = head;\nwhile (current.next !== null) {\n  current = current.next;\n}\n\nStep 2: Add new node\ncurrent.next = newNode;\n\nAfter: [A|→] → [B|→] → [C|→] → [X|null]',
                keyPoint: 'Must traverse to end first'
              },
              {
                id: 6,
                type: 'diagram',
                title: 'Real-World: Music Playlist',
                content: 'Linked list in action',
                visual: '🎵 Playlist Structure:\n\n[Song1: "Bohemian Rhapsody"|→] → \n[Song2: "Imagine"|→] → \n[Song3: "Hotel California"|→] → \n[Song4: "Stairway to Heaven"|null]\n\nOperations:\n• Skip to next: O(1)\n• Add new song at start: O(1)\n• Find specific song: O(n)',
                keyPoint: 'Perfect for sequential access with dynamic changes'
              },
              {
                id: 7,
                type: 'comparison',
                title: 'When to Use Linked Lists',
                content: 'Linked Lists vs Arrays',
                visual: '✅ Use Linked Lists when:\n• Frequent insertions/deletions at beginning\n• Size changes often\n• Don\'t need random access\n\n✅ Use Arrays when:\n• Need fast random access\n• Frequent access by index\n• Memory efficiency important\n• Mathematical operations',
                keyPoint: 'Choose the right tool for the job'
              },
              {
                id: 8,
                type: 'summary',
                title: 'Linked List Mastery! 🔗',
                content: 'You understand the chain structure',
                keyPoint: 'Great for dynamic, sequential data'
              }
            ]
          }
        }
      ],
      
      labs: [
        {
          id: 'build-linked-list',
          title: 'Build Your Own Linked List',
          difficulty: 'Beginner',
          description: 'Create a linked list from scratch and understand how it works',
          steps: [
            {
              title: 'Create a Node',
              instruction: 'First, let\'s create a simple node that can hold data and point to the next node',
              code: `class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}`,
              task: 'Create a node with your name',
              solution: 'let nameNode = new Node("Your Name");',
              requiresInput: true,
              inputType: 'code',
              inputPlaceholder: 'Write your code here: let myNode = new Node("Your Name");'
            },
            {
              title: 'Link Nodes Together',
              instruction: 'Now let\'s create a chain of nodes',
              code: `let first = new Node("Apple");
let second = new Node("Banana");
let third = new Node("Cherry");

first.next = second;
second.next = third;`,
              task: 'Create a chain of your favorite foods',
              solution: 'Understanding node connections',
              requiresInput: true,
              inputType: 'code',
              inputPlaceholder: 'Create your own food chain: let food1 = new Node("Pizza"); ...'
            },
            {
              title: 'Traverse the List',
              instruction: 'Walk through the entire list and print each item',
              code: `function printList(head) {
  let current = head;
  while (current !== null) {
    console.log(current.data);
    current = current.next;
  }
}`,
              task: 'Print your food chain',
              solution: 'Understanding list traversal',
              requiresInput: true,
              inputType: 'code',
              inputPlaceholder: 'Write code to traverse your list: printList(food1);'
            }
          ]
        }
      ]
    },

    // Stacks & Queues
    stacksQueues: {
      id: 'stacks-queues',
      title: 'Stacks & Queues',
      description: 'LIFO and FIFO data structures',
      
      notes: [
        {
          id: 'stack-plate-story',
          title: 'Stacks: The Plate Stack Story',
          difficulty: 'Beginner',
          content: {
            introduction: 'Think of a stack of plates in a cafeteria. You can only add plates to the top and take plates from the top. This is exactly how a stack data structure works - Last In, First Out (LIFO).',
            
            keyPoints: [
              'LIFO - Last In, First Out principle',
              'Only access the top element',
              'Push to add, Pop to remove',
              'Perfect for undo operations, function calls, and expression evaluation'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Browser Back Button',
                explanation: 'Each page you visit gets pushed onto a stack. Clicking back pops the most recent page.',
                code: 'browserHistory.push(currentPage); // Visit new page\nlet previousPage = browserHistory.pop(); // Go back'
              },
              {
                scenario: 'Undo in Text Editor',
                explanation: 'Each action gets pushed onto a stack. Undo pops the most recent action.',
                code: 'actions.push("typed hello"); // Action recorded\nlet lastAction = actions.pop(); // Undo last action'
              }
            ]
          }
        },
        {
          id: 'queue-line-story',
          title: 'Queues: The Fair Line Story',
          difficulty: 'Beginner',
          content: {
            introduction: 'A queue is like a line at a coffee shop - first person in line gets served first. This is the First In, First Out (FIFO) principle that makes queues fair and orderly.',
            
            keyPoints: [
              'FIFO - First In, First Out principle',
              'Add at the back (enqueue), remove from the front (dequeue)',
              'Fair processing - no cutting in line!',
              'Perfect for task scheduling, breadth-first search, and handling requests'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Print Queue',
                explanation: 'Documents are printed in the order they were submitted - first submitted, first printed.',
                code: 'printQueue.enqueue(document); // Add to queue\nlet nextDoc = printQueue.dequeue(); // Print next'
              },
              {
                scenario: 'Customer Service',
                explanation: 'Customers are served in the order they called - fair and organized.',
                code: 'customerQueue.enqueue(newCustomer); // Customer calls\nlet nextCustomer = customerQueue.dequeue(); // Serve next'
              }
            ]
          }
        }
      ],
      
      quizzes: [
        {
          id: 'stacks-queues-mastery-quiz',
          title: 'Stacks & Queues Mastery Quiz',
          difficulty: 'Beginner',
          questions: [
            {
              id: 1,
              question: 'What does LIFO stand for in the context of stacks?',
              options: ['Last In, First Out', 'Last Item, First Operation', 'Linear In, Fast Out', 'Limited Input, Full Output'],
              correctAnswer: 0,
              explanation: 'LIFO means Last In, First Out - like a stack of plates where you take from the top.',
              userInput: true
            },
            {
              id: 2,
              question: 'Which real-world scenario best represents a queue?',
              options: ['Stack of books', 'Undo button in text editor', 'Line at coffee shop', 'Pile of dishes'],
              correctAnswer: 2,
              explanation: 'A line at a coffee shop follows FIFO - first person in line gets served first, just like a queue.',
              userInput: true
            },
            {
              id: 3,
              question: 'What happens when you call push() on a stack?',
              options: ['Removes the top element', 'Adds element to the bottom', 'Adds element to the top', 'Clears the stack'],
              correctAnswer: 2,
              explanation: 'push() adds a new element to the top of the stack.',
              userInput: true
            },
            {
              id: 4,
              question: 'In a print queue, when a new document is added, where does it go?',
              options: ['Front of the queue', 'Back of the queue', 'Middle of the queue', 'Replaces the first document'],
              correctAnswer: 1,
              explanation: 'New documents are added to the back of the queue (enqueue operation) to maintain FIFO order.',
              userInput: true
            },
            {
              id: 5,
              question: 'Why are stacks perfect for implementing undo functionality?',
              options: ['They are fast', 'They store everything', 'Most recent action is on top', 'They use less memory'],
              correctAnswer: 2,
              explanation: 'Stacks keep the most recent action on top, so undo naturally gets the last thing you did.',
              userInput: true
            }
          ]
        }
      ],
      
      slides: [
        {
          id: 'stack-queue-operations-workflow',
          title: 'Stack & Queue Operations Workflow',
          difficulty: 'Beginner',
          slideData: {
            totalSlides: 10,
            slides: [
              {
                id: 1,
                type: 'title',
                title: 'Stack & Queue Operations',
                subtitle: 'Understanding LIFO and FIFO data structures',
                visual: '📚'
              },
              {
                id: 2,
                type: 'diagram',
                title: 'Stack Visualization: Plate Stack',
                content: 'Understanding LIFO principle',
                visual: 'Stack (LIFO):\n\n    ┌─────┐ ← push() adds here\n    │  3  │ ← pop() removes from here\n    ├─────┤\n    │  2  │\n    ├─────┤\n    │  1  │ ← bottom (first added)\n    └─────┘\n\nOperations:\n• push(4) → adds 4 to top\n• pop() → removes 3, returns it',
                keyPoint: 'Last In, First Out - like a stack of plates'
              },
              {
                id: 3,
                type: 'workflow',
                title: 'Stack Push Operation',
                content: 'Adding elements to the stack',
                visual: 'Before push(4):\n[1, 2, 3] ← top\n\nStep 1: Create space at top\nStep 2: Place new element\nStep 3: Update top pointer\n\nAfter push(4):\n[1, 2, 3, 4] ← top\n\nTime Complexity: O(1)',
                keyPoint: 'Always add to the top - constant time'
              },
              {
                id: 4,
                type: 'workflow',
                title: 'Stack Pop Operation',
                content: 'Removing elements from the stack',
                visual: 'Before pop():\n[1, 2, 3, 4] ← top\n\nStep 1: Save top element (4)\nStep 2: Remove top element\nStep 3: Update top pointer\nStep 4: Return saved element\n\nAfter pop():\n[1, 2, 3] ← top\nReturned: 4',
                keyPoint: 'Always remove from top - constant time'
              },
              {
                id: 5,
                type: 'diagram',
                title: 'Queue Visualization: Coffee Shop Line',
                content: 'Understanding FIFO principle',
                visual: 'Queue (FIFO):\n\nFront ← dequeue()     enqueue() → Back\n  ↓                              ↑\n┌───┬───┬───┬───┐\n│ 1 │ 2 │ 3 │ 4 │\n└───┴───┴───┴───┘\n  ↑                              ↑\nServe first        Add new customers\n\nOperations:\n• enqueue(5) → adds 5 to back\n• dequeue() → removes 1, returns it',
                keyPoint: 'First In, First Out - fair like a line'
              },
              {
                id: 6,
                type: 'workflow',
                title: 'Queue Enqueue Operation',
                content: 'Adding elements to the queue',
                visual: 'Before enqueue(5):\nFront [1, 2, 3, 4] Back\n\nStep 1: Go to back of queue\nStep 2: Add new element\nStep 3: Update back pointer\n\nAfter enqueue(5):\nFront [1, 2, 3, 4, 5] Back\n\nTime Complexity: O(1)',
                keyPoint: 'Always add to the back - fair ordering'
              },
              {
                id: 7,
                type: 'workflow',
                title: 'Queue Dequeue Operation',
                content: 'Removing elements from the queue',
                visual: 'Before dequeue():\nFront [1, 2, 3, 4, 5] Back\n\nStep 1: Save front element (1)\nStep 2: Remove front element\nStep 3: Update front pointer\nStep 4: Return saved element\n\nAfter dequeue():\nFront [2, 3, 4, 5] Back\nReturned: 1',
                keyPoint: 'Always remove from front - maintains order'
              },
              {
                id: 8,
                type: 'comparison',
                title: 'Stack vs Queue Comparison',
                content: 'When to use each data structure',
                visual: '📚 STACK (LIFO):\n✅ Undo operations\n✅ Function call management\n✅ Expression evaluation\n✅ Browser back button\n\n🚶 QUEUE (FIFO):\n✅ Task scheduling\n✅ Print job management\n✅ Breadth-first search\n✅ Customer service systems',
                keyPoint: 'Choose based on the order you need'
              },
              {
                id: 9,
                type: 'example',
                title: 'Real-World Example: Text Editor',
                content: 'Stack for undo functionality',
                visual: 'User Actions:\n1. Type "Hello"\n2. Type " World"\n3. Delete "World"\n4. Press Undo\n\nUndo Stack:\n┌─────────────┐\n│ Delete "World" │ ← Undo this\n├─────────────┤\n│ Type " World"  │\n├─────────────┤\n│ Type "Hello"   │\n└─────────────┘\n\nResult: "Hello World" restored!',
                keyPoint: 'Stack naturally handles most recent first'
              },
              {
                id: 10,
                type: 'summary',
                title: 'Stack & Queue Mastery! 🎯',
                content: 'You understand both LIFO and FIFO',
                keyPoint: 'Perfect for different ordering needs'
              }
            ]
          }
        }
      ],
      
      labs: [
        {
          id: 'stack-implementation',
          title: 'Build a Stack for Undo Functionality',
          difficulty: 'Beginner',
          description: 'Create a stack to implement undo functionality in a simple text editor',
          steps: [
            {
              title: 'Create Stack Class',
              instruction: 'Build a basic stack with push and pop operations',
              code: `class Stack {
  constructor() {
    this.items = [];
  }
  
  push(item) {
    this.items.push(item);
  }
  
  pop() {
    return this.items.pop();
  }
  
  isEmpty() {
    return this.items.length === 0;
  }
}`,
              task: 'Test your stack with some operations',
              solution: 'Understanding stack implementation'
            },
            {
              title: 'Implement Undo System',
              instruction: 'Use your stack to track text editor actions',
              code: `let undoStack = new Stack();
let text = "";

function type(newText) {
  undoStack.push(text); // Save current state
  text += newText;
}

function undo() {
  if (!undoStack.isEmpty()) {
    text = undoStack.pop(); // Restore previous state
  }
}`,
              task: 'Try typing and undoing',
              solution: 'Understanding practical stack usage'
            }
          ]
        }
      ]
    },

    // Basic Sorting & Searching
    basicSortingSearching: {
      id: 'basic-sorting-searching',
      title: 'Basic Sorting & Searching',
      description: 'Fundamental algorithms for organizing and finding data',
      
      notes: [
        {
          id: 'sorting-story',
          title: 'Sorting: Organizing Your Digital Life',
          difficulty: 'Beginner',
          content: {
            introduction: 'Sorting is like organizing your closet - you arrange things in a specific order to make finding them easier. In programming, we sort data to make searching faster and more efficient.',
            
            keyPoints: [
              'Bubble Sort: Compare neighbors and swap if needed (like bubbles rising)',
              'Selection Sort: Find the smallest and put it first, repeat',
              'Insertion Sort: Take each item and insert it in the right place',
              'Built-in sorts are usually O(n log n) and very optimized'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Netflix Recommendations',
                explanation: 'Netflix sorts movies by your preferences to show the best matches first.',
                code: 'movies.sort((a, b) => b.matchScore - a.matchScore);'
              },
              {
                scenario: 'Contact List',
                explanation: 'Your phone sorts contacts alphabetically so you can find people quickly.',
                code: 'contacts.sort((a, b) => a.name.localeCompare(b.name));'
              }
            ]
          }
        }
      ],
      
      labs: [
        {
          id: 'bubble-sort-lab',
          title: 'Bubble Sort Visualization Lab',
          difficulty: 'Beginner',
          description: 'Implement and visualize bubble sort step by step',
          steps: [
            {
              title: 'Understand the Concept',
              instruction: 'Bubble sort compares adjacent elements and swaps them if they\'re in wrong order',
              code: `// Like bubbles rising to the surface
// Larger elements "bubble up" to the end
[64, 34, 25, 12, 22, 11, 90]
// After first pass: [34, 25, 12, 22, 11, 64, 90]`,
              task: 'Trace through one pass manually',
              solution: 'Understanding the bubble concept'
            },
            {
              title: 'Implement Bubble Sort',
              instruction: 'Write the bubble sort algorithm',
              code: `function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        // Swap elements
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}`,
              task: 'Test with [64, 34, 25, 12, 22, 11, 90]',
              solution: 'Should return [11, 12, 22, 25, 34, 64, 90]'
            }
          ]
        }
      ],
      
      quizzes: [
        {
          id: 'sorting-searching-fundamentals-quiz',
          title: 'Sorting & Searching Fundamentals Quiz',
          difficulty: 'Beginner',
          questions: [
            {
              id: 1,
              question: 'Why is bubble sort called "bubble" sort?',
              options: ['It creates bubbles in memory', 'Large elements "bubble up" to the end', 'It pops like bubbles', 'It was invented by someone named Bubble'],
              correctAnswer: 1,
              explanation: 'Large elements gradually "bubble up" to their correct position at the end, like air bubbles rising in water.',
              userInput: true
            },
            {
              id: 2,
              question: 'What is the time complexity of bubble sort in the worst case?',
              options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(1)'],
              correctAnswer: 2,
              explanation: 'Bubble sort has nested loops, making it O(n²) in the worst case when the array is reverse sorted.',
              userInput: true
            },
            {
              id: 3,
              question: 'Which sorting algorithm finds the smallest element and puts it first?',
              options: ['Bubble Sort', 'Selection Sort', 'Insertion Sort', 'Merge Sort'],
              correctAnswer: 1,
              explanation: 'Selection sort repeatedly selects the smallest remaining element and places it in the correct position.',
              userInput: true
            },
            {
              id: 4,
              question: 'What is the main advantage of insertion sort?',
              options: ['Fastest for all cases', 'Uses least memory', 'Efficient for small or nearly sorted arrays', 'Most complex algorithm'],
              correctAnswer: 2,
              explanation: 'Insertion sort is very efficient for small datasets and arrays that are already mostly sorted.',
              userInput: true
            },
            {
              id: 5,
              question: 'Why do we sort data before searching?',
              options: ['It looks prettier', 'To make binary search possible', 'To use less memory', 'To confuse hackers'],
              correctAnswer: 1,
              explanation: 'Sorted data enables binary search, which is much faster (O(log n)) than linear search (O(n)).',
              userInput: true
            }
          ]
        }
      ],
      
      slides: [
        {
          id: 'sorting-algorithms-workflow',
          title: 'Sorting Algorithms Workflow',
          difficulty: 'Beginner',
          slideData: {
            totalSlides: 8,
            slides: [
              {
                id: 1,
                type: 'title',
                title: 'Sorting Algorithms Workflow',
                subtitle: 'Understanding how to organize data efficiently',
                visual: '🔄'
              },
              {
                id: 2,
                type: 'diagram',
                title: 'Why Sort? The Netflix Example',
                content: 'Real-world importance of sorting',
                visual: 'Unsorted Movies:\n[Action, Comedy, Horror, Drama, Sci-Fi]\n↓ Sort by your preferences ↓\n[Comedy, Sci-Fi, Action, Drama, Horror]\n\nResult: You see your favorites first!\n\n🎯 Sorting makes finding things faster',
                keyPoint: 'Sorting improves user experience and search speed'
              },
              {
                id: 3,
                type: 'workflow',
                title: 'Bubble Sort: Step-by-Step',
                content: 'How bubble sort works',
                visual: 'Array: [64, 34, 25, 12]\n\nPass 1:\n64 > 34? Swap → [34, 64, 25, 12]\n64 > 25? Swap → [34, 25, 64, 12]\n64 > 12? Swap → [34, 25, 12, 64] ✓\n\nPass 2:\n34 > 25? Swap → [25, 34, 12, 64]\n34 > 12? Swap → [25, 12, 34, 64] ✓\n\nContinue until sorted...',
                keyPoint: 'Compare adjacent elements and swap if needed'
              },
              {
                id: 4,
                type: 'diagram',
                title: 'Bubble Sort Visualization',
                content: 'Visual representation of bubbling',
                visual: 'Like bubbles rising in water:\n\n[64][34][25][12]  ← Start\n[34][64][25][12]  ← 64 moves right\n[34][25][64][12]  ← 64 moves right\n[34][25][12][64]  ← 64 "bubbled" to end\n\n[25][34][12][64]  ← Continue with 34\n[25][12][34][64]  ← 34 finds its place\n\n[12][25][34][64]  ← Final sorted array',
                keyPoint: 'Largest elements bubble to the end first'
              },
              {
                id: 5,
                type: 'comparison',
                title: 'Sorting Algorithm Comparison',
                content: 'When to use each algorithm',
                visual: '🫧 BUBBLE SORT:\n• Time: O(n²)\n• Space: O(1)\n• Use: Educational purposes\n• Pro: Simple to understand\n\n🎯 SELECTION SORT:\n• Time: O(n²)\n• Space: O(1)\n• Use: Small datasets\n• Pro: Minimal swaps\n\n📝 INSERTION SORT:\n• Time: O(n²) worst, O(n) best\n• Space: O(1)\n• Use: Small or nearly sorted data\n• Pro: Efficient for small arrays',
                keyPoint: 'Choose based on your data size and characteristics'
              },
              {
                id: 6,
                type: 'diagram',
                title: 'Linear Search vs Binary Search',
                content: 'Why sorting enables faster searching',
                visual: 'LINEAR SEARCH (Unsorted):\n[7, 3, 9, 1, 5, 2, 8] Find 5\n ↑ ↑ ↑ ↑ ✓ Check each one: O(n)\n\nBINARY SEARCH (Sorted):\n[1, 2, 3, 5, 7, 8, 9] Find 5\n       ↑ Check middle\n   ↑ Go left half\n     ✓ Found! Only 3 checks: O(log n)',
                keyPoint: 'Sorted data enables much faster searching'
              },
              {
                id: 7,
                type: 'example',
                title: 'Real-World: Phone Contacts',
                content: 'Sorting in everyday apps',
                visual: 'Your Phone Contacts:\n\nUnsorted: [Zoe, Alice, Bob, Charlie]\n↓ Phone automatically sorts ↓\nSorted: [Alice, Bob, Charlie, Zoe]\n\nWhen you search for "Charlie":\n• Linear search: Check Alice, Bob, Charlie ✓\n• Binary search: Jump to middle, find faster!\n\nResult: Instant contact lookup! 📱',
                keyPoint: 'Sorting powers the apps you use every day'
              },
              {
                id: 8,
                type: 'summary',
                title: 'Sorting & Searching Mastery! 🎯',
                content: 'You understand the fundamentals',
                keyPoint: 'Sorting makes searching faster and data more useful'
              }
            ]
          }
        }
      ]
    },

    // Recursion Fundamentals
    recursionFundamentals: {
      id: 'recursion-fundamentals',
      title: 'Recursion Fundamentals',
      description: 'Functions that call themselves to solve problems',
      
      notes: [
        {
          id: 'recursion-story',
          title: 'Recursion: The Russian Doll Principle',
          difficulty: 'Beginner',
          content: {
            introduction: 'Recursion is like Russian dolls (Matryoshka) - each doll contains a smaller version of itself. In programming, a recursive function calls itself with a smaller version of the problem until it reaches the simplest case.',
            
            keyPoints: [
              'Base case: The simplest version that doesn\'t need recursion',
              'Recursive case: The function calls itself with a smaller problem',
              'Each call gets its own space on the call stack',
              'Great for problems that can be broken into similar smaller problems'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Factorial Calculation',
                explanation: '5! = 5 × 4! = 5 × 4 × 3! = 5 × 4 × 3 × 2 × 1',
                code: 'function factorial(n) { return n <= 1 ? 1 : n * factorial(n - 1); }'
              },
              {
                scenario: 'File System Navigation',
                explanation: 'To count files in a folder, count files in current folder + files in all subfolders.',
                code: 'function countFiles(folder) { return folder.files + folder.subfolders.map(countFiles).sum(); }'
              }
            ]
          }
        }
      ],
      
      quizzes: [
        {
          id: 'recursion-fundamentals-quiz',
          title: 'Recursion Fundamentals Quiz',
          difficulty: 'Beginner',
          questions: [
            {
              id: 1,
              question: 'What is the most important part of any recursive function?',
              options: ['The recursive call', 'The base case', 'The return statement', 'The parameters'],
              correctAnswer: 1,
              explanation: 'The base case is crucial - it stops the recursion and prevents infinite loops.',
              userInput: true
            },
            {
              id: 2,
              question: 'What happens if a recursive function has no base case?',
              options: ['It runs faster', 'It uses less memory', 'It causes infinite recursion/stack overflow', 'It returns null'],
              correctAnswer: 2,
              explanation: 'Without a base case, the function keeps calling itself forever, eventually causing a stack overflow.',
              userInput: true
            },
            {
              id: 3,
              question: 'What does factorial(4) equal?',
              options: ['10', '16', '24', '20'],
              correctAnswer: 2,
              explanation: 'factorial(4) = 4 × 3 × 2 × 1 = 24',
              userInput: true
            },
            {
              id: 4,
              question: 'In the Fibonacci sequence, what comes after 0, 1, 1, 2, 3, 5?',
              options: ['7', '8', '9', '6'],
              correctAnswer: 1,
              explanation: 'Each Fibonacci number is the sum of the two preceding ones: 3 + 5 = 8',
              userInput: true
            },
            {
              id: 5,
              question: 'Why is recursion like Russian dolls (Matryoshka)?',
              options: ['They are both from Russia', 'Each contains a smaller version of itself', 'They are both colorful', 'They are both old'],
              correctAnswer: 1,
              explanation: 'Just like Russian dolls contain smaller versions of themselves, recursive functions call smaller versions of themselves.',
              userInput: true
            }
          ]
        }
      ],
      
      slides: [
        {
          id: 'recursion-workflow-slides',
          title: 'Recursion Workflow & Visualization',
          difficulty: 'Beginner',
          slideData: {
            totalSlides: 8,
            slides: [
              {
                id: 1,
                type: 'title',
                title: 'Recursion Workflow',
                subtitle: 'Understanding functions that call themselves',
                visual: '🪆'
              },
              {
                id: 2,
                type: 'diagram',
                title: 'The Russian Doll Analogy',
                content: 'Understanding recursive structure',
                visual: 'Russian Dolls (Matryoshka):\n\n🪆 Big Doll\n  └─ 🪆 Medium Doll\n      └─ 🪆 Small Doll\n          └─ 🪆 Tiny Doll (base case)\n\nRecursion:\nsolve(big_problem)\n  └─ solve(medium_problem)\n      └─ solve(small_problem)\n          └─ solve(tiny_problem) ← base case',
                keyPoint: 'Each level contains a smaller version of the same thing'
              },
              {
                id: 3,
                type: 'workflow',
                title: 'Recursion Components',
                content: 'Every recursive function needs these parts',
                visual: 'function recursiveFunction(input) {\n  // 1. BASE CASE (stopping condition)\n  if (input meets base condition) {\n    return simple_answer;\n  }\n  \n  // 2. RECURSIVE CASE (call itself)\n  return recursiveFunction(smaller_input);\n}\n\n✅ Base case: When to stop\n✅ Recursive case: How to continue\n✅ Progress: Each call gets closer to base case',
                keyPoint: 'Base case prevents infinite recursion'
              },
              {
                id: 4,
                type: 'workflow',
                title: 'Factorial Step-by-Step',
                content: 'How factorial(4) works',
                visual: 'factorial(4) calls:\n\nfactorial(4)\n├─ 4 * factorial(3)\n    ├─ 3 * factorial(2)\n        ├─ 2 * factorial(1)\n            └─ 1 (base case!)\n\nUnwinding:\nfactorial(1) = 1\nfactorial(2) = 2 * 1 = 2\nfactorial(3) = 3 * 2 = 6\nfactorial(4) = 4 * 6 = 24',
                keyPoint: 'Recursion goes down, then builds the answer back up'
              },
              {
                id: 5,
                type: 'diagram',
                title: 'Call Stack Visualization',
                content: 'How the computer manages recursive calls',
                visual: 'Call Stack for factorial(3):\n\n┌─────────────┐ ← Top of stack\n│ factorial(1)│   return 1\n├─────────────┤\n│ factorial(2)│   waiting for factorial(1)\n├─────────────┤\n│ factorial(3)│   waiting for factorial(2)\n└─────────────┘ ← Bottom of stack\n\nEach call waits for the one above it to finish!',
                keyPoint: 'The call stack keeps track of all pending function calls'
              },
              {
                id: 6,
                type: 'workflow',
                title: 'Fibonacci Sequence',
                content: 'Another classic recursive example',
                visual: 'Fibonacci: 0, 1, 1, 2, 3, 5, 8, 13...\n\nfib(5) = fib(4) + fib(3)\n       = (fib(3) + fib(2)) + (fib(2) + fib(1))\n       = ((fib(2) + fib(1)) + (fib(1) + fib(0))) + ...\n\nBase cases:\nfib(0) = 0\nfib(1) = 1\n\nResult: fib(5) = 5',
                keyPoint: 'Each Fibonacci number is the sum of the two before it'
              },
              {
                id: 7,
                type: 'example',
                title: 'Real-World: File System',
                content: 'Recursion in everyday computing',
                visual: 'Counting files in a folder:\n\n📁 Documents/\n├─ 📄 resume.pdf\n├─ 📁 Photos/\n│   ├─ 📄 vacation1.jpg\n│   └─ 📄 vacation2.jpg\n└─ 📁 Projects/\n    └─ 📄 code.js\n\ncountFiles(Documents) =\n  1 (resume.pdf) +\n  countFiles(Photos) +    // 2 files\n  countFiles(Projects)    // 1 file\n= 1 + 2 + 1 = 4 total files',
                keyPoint: 'Recursion naturally handles nested structures'
              },
              {
                id: 8,
                type: 'summary',
                title: 'Recursion Mastery! 🎯',
                content: 'You understand the recursive mindset',
                keyPoint: 'Break big problems into smaller versions of themselves'
              }
            ]
          }
        }
      ],
      
      labs: [
        {
          id: 'recursion-practice-lab',
          title: 'Recursion Practice Lab',
          difficulty: 'Beginner',
          description: 'Practice writing recursive functions with clear base cases',
          steps: [
            {
              title: 'Factorial Function',
              instruction: 'Write a recursive function to calculate factorial',
              code: `function factorial(n) {
  // Base case: factorial of 0 or 1 is 1
  if (n <= 1) {
    return 1;
  }
  
  // Recursive case: n! = n × (n-1)!
  return n * factorial(n - 1);
}`,
              task: 'Test with factorial(5)',
              solution: 'Should return 120 (5 × 4 × 3 × 2 × 1)'
            },
            {
              title: 'Fibonacci Sequence',
              instruction: 'Calculate Fibonacci numbers recursively',
              code: `function fibonacci(n) {
  // Base cases
  if (n <= 1) {
    return n;
  }
  
  // Recursive case: F(n) = F(n-1) + F(n-2)
  return fibonacci(n - 1) + fibonacci(n - 2);
}`,
              task: 'Test with fibonacci(6)',
              solution: 'Should return 8 (sequence: 0,1,1,2,3,5,8)'
            }
          ]
        }
      ]
    }
  },

  // 🟡 INTERMEDIATE LEVEL CONTENT
  intermediate: {
    
    // Hash Maps & Hash Sets
    hashMapsAndSets: {
      id: 'hash-maps-sets',
      title: 'Hash Maps & Hash Sets',
      description: 'Lightning-fast lookups and unique collections',
      
      notes: [
        {
          id: 'hash-map-magic',
          title: 'Hash Maps: The Magic Dictionary',
          difficulty: 'Intermediate',
          content: {
            introduction: 'Imagine a magical dictionary where you can instantly find any word\'s definition. Hash maps work like this magic - they use a special function to instantly locate any piece of data.',
            
            keyPoints: [
              'Key-value pairs for instant lookups - O(1) average time',
              'Hash function converts keys into array indices',
              'Perfect for counting, grouping, and fast lookups',
              'Handle collisions when different keys hash to same index'
            ],
            
            realWorldExamples: [
              {
                scenario: 'Phone Contacts',
                explanation: 'Your phone instantly finds a contact by name, no matter how many contacts you have.',
                code: 'contacts.set("John", "555-1234"); // Store\nlet johnNumber = contacts.get("John"); // Instant lookup'
              },
              {
                scenario: 'Website Cache',
                explanation: 'Websites store frequently accessed data in hash maps for instant retrieval.',
                code: 'cache.set(url, pageData); // Cache page\nlet cachedPage = cache.get(url); // Instant access'
              }
            ]
          }
        }
      ],
      
      labs: [
        {
          id: 'word-frequency-counter',
          title: 'Build a Word Frequency Counter',
          difficulty: 'Intermediate',
          description: 'Use hash maps to count word frequencies in text',
          steps: [
            {
              title: 'Basic Word Counter',
              instruction: 'Count how many times each word appears in a sentence',
              code: `function countWords(text) {
  let wordCount = new Map();
  let words = text.toLowerCase().split(' ');
  
  for (let word of words) {
    if (wordCount.has(word)) {
      wordCount.set(word, wordCount.get(word) + 1);
    } else {
      wordCount.set(word, 1);
    }
  }
  
  return wordCount;
}`,
              task: 'Try with: "hello world hello"',
              solution: 'Should return: hello: 2, world: 1'
            }
          ]
        }
      ]
    },

    // Trees & Binary Trees
    treesAndBinaryTrees: {
      id: 'trees-binary-trees',
      title: 'Trees & Binary Trees',
      description: 'Hierarchical data structures',
      
      notes: [
        {
          id: 'family-tree-story',
          title: 'Trees: The Family Tree Connection',
          difficulty: 'Intermediate',
          content: {
            introduction: 'Think of your family tree - you have parents, grandparents, and maybe children. Trees in programming work the same way, with nodes having parent-child relationships.',
            
            keyPoints: [
              'Hierarchical structure with parent-child relationships',
              'Root node at the top, leaf nodes at the bottom',
              'Binary trees have at most 2 children per node',
              'Great for searching, sorting, and organizing hierarchical data'
            ],
            
            realWorldExamples: [
              {
                scenario: 'File System',
                explanation: 'Your computer\'s folders and files form a tree structure.',
                code: 'Documents/ → Photos/ → vacation.jpg'
              },
              {
                scenario: 'Company Hierarchy',
                explanation: 'CEO at root, managers as internal nodes, employees as leaves.',
                code: 'CEO → Managers → Team Leads → Developers'
              }
            ]
          }
        }
      ]
    }
  },

  // 🔴 ADVANCED LEVEL CONTENT
  advanced: {
    
    // Dynamic Programming
    dynamicProgramming: {
      id: 'dynamic-programming',
      title: 'Dynamic Programming',
      description: 'Optimization through smart problem-solving',
      
      notes: [
        {
          id: 'dp-fibonacci-story',
          title: 'Dynamic Programming: The Smart Calculation Story',
          difficulty: 'Advanced',
          content: {
            introduction: 'Imagine you\'re calculating something complex and you realize you\'re doing the same calculations over and over. Dynamic Programming is like having a smart notebook where you write down answers so you never have to calculate the same thing twice.',
            
            keyPoints: [
              'Break complex problems into smaller subproblems',
              'Store solutions to avoid recalculating (memoization)',
              'Build solutions bottom-up (tabulation)',
              'Optimal substructure and overlapping subproblems are key'
            ],
            
            realWorldExamples: [
              {
                scenario: 'GPS Route Planning',
                explanation: 'GPS calculates the shortest path by remembering the best routes to intermediate points.',
                code: 'bestRoute[destination] = min(allPossibleRoutes)'
              },
              {
                scenario: 'Video Game Optimization',
                explanation: 'Games use DP to optimize resource allocation and pathfinding.',
                code: 'optimalStrategy[level] = bestChoice(currentOptions)'
              }
            ]
          }
        }
      ]
    }
  }
};