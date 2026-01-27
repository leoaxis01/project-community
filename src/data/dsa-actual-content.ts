// 🎯 DSA COMPREHENSIVE CONTENT
// Real, interactive content generated with AI tools
// Student-first approach with practical examples

export const dsaActualContent = {
  
  // 🏆 LEARNING MILESTONES & PROGRESS TRACKING
  milestones: {
    beginner: [
      { id: 1, title: "🎯 DSA Explorer", description: "Understand what DSA is", xp: 100, badge: "🏅" },
      { id: 2, title: "🅿️ Array Master", description: "Master array operations", xp: 200, badge: "🎖️" },
      { id: 3, title: "📝 String Wizard", description: "Manipulate strings like magic", xp: 150, badge: "🧙‍♂️" },
      { id: 4, title: "🔍 Search Detective", description: "Find anything in arrays", xp: 180, badge: "🕵️" },
      { id: 5, title: "📊 Sort Champion", description: "Organize data perfectly", xp: 220, badge: "🏆" }
    ],
    intermediate: [
      { id: 6, title: "🚂 Linked List Engineer", description: "Connect data like train cars", xp: 300, badge: "🚂" },
      { id: 7, title: "🍽️ Stack & Queue Pro", description: "Master LIFO and FIFO", xp: 250, badge: "⚡" },
      { id: 8, title: "🌳 Tree Climber", description: "Navigate hierarchical data", xp: 400, badge: "🌲" },
      { id: 9, title: "🗺️ Graph Explorer", description: "Map connections everywhere", xp: 450, badge: "🗺️" },
      { id: 10, title: "💎 Hash Table Genius", description: "Lightning-fast data access", xp: 350, badge: "💎" }
    ],
    advanced: [
      { id: 11, title: "🧩 DP Puzzle Solver", description: "Break complex problems down", xp: 500, badge: "🧩" },
      { id: 12, title: "⚡ Algorithm Optimizer", description: "Make code blazingly fast", xp: 600, badge: "⚡" },
      { id: 13, title: "🏗️ System Architect", description: "Design scalable systems", xp: 700, badge: "🏗️" },
      { id: 14, title: "🎯 Interview Ace", description: "Crush technical interviews", xp: 800, badge: "🎯" },
      { id: 15, title: "🚀 DSA Grandmaster", description: "Master of all algorithms", xp: 1000, badge: "🚀" }
    ]
  },

  // 🎮 GAMIFICATION SYSTEM
  gamification: {
    levels: [
      { level: 1, title: "Newbie Coder", minXP: 0, maxXP: 299, color: "bg-gray-500" },
      { level: 2, title: "Code Apprentice", minXP: 300, maxXP: 699, color: "bg-green-500" },
      { level: 3, title: "Algorithm Explorer", minXP: 700, maxXP: 1199, color: "bg-blue-500" },
      { level: 4, title: "Data Structure Ninja", minXP: 1200, maxXP: 1999, color: "bg-purple-500" },
      { level: 5, title: "DSA Grandmaster", minXP: 2000, maxXP: 9999, color: "bg-gold-500" }
    ],
    achievements: [
      { id: "first_array", title: "First Steps", description: "Created your first array", icon: "🎯" },
      { id: "speed_demon", title: "Speed Demon", description: "Solved 5 problems in under 10 minutes", icon: "⚡" },
      { id: "bug_hunter", title: "Bug Hunter", description: "Fixed 10 coding errors", icon: "🐛" },
      { id: "project_builder", title: "Project Builder", description: "Completed your first project", icon: "🏗️" },
      { id: "help_seeker", title: "Smart Learner", description: "Used help resources 5 times", icon: "🧠" }
    ]
  },
  
  // 📚 LEARN - Real Learning Materials
  learn: {
    
    // 🌱 BEGINNER CONTENT
    beginner: {
      
      // Week 1: What is DSA? (Real Content)
      week1_dsa_intro: {
        title: "🤔 What is DSA? (Your First Day!)",
        subtitle: "Think of it like organizing your room, but for computers!",
        
        // Real explanation content
        content: {
          story: `
            🏠 **Imagine your room is a mess...**
            
            Your clothes are everywhere, books scattered, and you can't find anything! 
            Sound familiar? 😅
            
            Now imagine you organize everything:
            - 👕 Clothes in the wardrobe (sorted by type)
            - 📚 Books on shelves (alphabetically arranged)  
            - 🎮 Games in labeled boxes (by genre)
            
            **That's exactly what Data Structures do for computers!**
            
            🧠 **Data Structures** = Different ways to organize information
            ⚡ **Algorithms** = Step-by-step instructions to find/use that information
            
            **Real Example:**
            - Your phone's contact list = Data Structure (organized list)
            - Searching for "Mom" = Algorithm (step-by-step search)
            
            🎯 **Fun Fact:** Every app you use has data structures!
            - 📱 Instagram feed = Array of posts
            - 🎵 Spotify playlist = Linked list of songs
            - 🔙 Browser back button = Stack of pages
            - 🚶‍♂️ McDonald's queue = Queue data structure
          `,
          
          interactiveDemo: {
            title: "🎮 Try It Yourself!",
            description: "Click on these real-world examples to see DSA in action:",
            examples: [
              {
                name: "📱 Social Media Feed",
                structure: "Array",
                demo: "posts = ['Photo 1', 'Video 2', 'Story 3'] → Access any post instantly!",
                realWorld: "Instagram, Facebook, Twitter feeds"
              },
              {
                name: "🎵 Music Playlist",
                structure: "Linked List", 
                demo: "Song1 → Song2 → Song3 → Next song flows naturally",
                realWorld: "Spotify, Apple Music, YouTube Music"
              },
              {
                name: "🔙 Browser History",
                structure: "Stack",
                demo: "Page3 (top) → Page2 → Page1 (bottom) → Back button removes from top",
                realWorld: "Chrome, Firefox, Safari back button"
              },
              {
                name: "🎬 Netflix Queue",
                structure: "Queue",
                demo: "Movie1 → Movie2 → Movie3 → First added, first watched",
                realWorld: "Netflix watchlist, print queue"
              }
            ]
          },
          
          analogies: [
            {
              concept: "Array",
              analogy: "🅿️ Parking lot with numbered spaces",
              explanation: "Each car (data) has a specific spot (index). Space 1, Space 2, Space 3..."
            },
            {
              concept: "Stack",
              analogy: "🍽️ Stack of plates",
              explanation: "You can only add/remove from the top. Last plate in, first plate out!"
            },
            {
              concept: "Queue",
              analogy: "🚶‍♂️ Line at McDonald's",
              explanation: "First person in line gets served first. Fair and simple!"
            },
            {
              concept: "Tree",
              analogy: "👨‍👩‍👧‍👦 Family tree",
              explanation: "Parents at top, children below. Everyone connected!"
            }
          ],
          
          whyItMatters: [
            "💰 **Get better jobs** - Every tech company asks DSA questions",
            "🧠 **Think like a programmer** - Break big problems into small steps", 
            "⚡ **Write faster code** - Your apps won't crash or freeze",
            "🎯 **Solve real problems** - From Netflix recommendations to GPS navigation",
            "🚀 **Build amazing apps** - Instagram, WhatsApp, Google all use DSA",
            "💡 **Become a problem solver** - DSA teaches you to think systematically"
          ],
          
          confidenceBuilders: [
            {
              title: "🎯 You Already Know DSA!",
              examples: [
                "📚 Organizing books by author = Sorting algorithm",
                "🔍 Finding a word in dictionary = Binary search",
                "📞 Phone contacts A-Z = Sorted array",
                "🎮 Game inventory slots = Array with fixed size",
                "📝 Undo button in apps = Stack (Last action first to undo)"
              ]
            },
            {
              title: "🏆 Success Stories",
              stories: [
                "Sarah learned arrays in 1 week and got her first internship!",
                "Mike mastered sorting and built a music recommendation app!",
                "Priya understood trees and aced her Google interview!",
                "Alex learned graphs and created a social network analyzer!"
              ]
            }
          ],
          
          learningPath: {
            title: "🗺️ Your Learning Journey",
            description: "Here's exactly how you'll become a DSA master:",
            phases: [
              {
                phase: 1,
                title: "🌱 Foundation (Weeks 1-4)",
                skills: ["Arrays", "Strings", "Basic Algorithms", "Problem Solving"],
                outcome: "Build simple apps, solve easy problems",
                confidence: "Feel comfortable with basic programming"
              },
              {
                phase: 2,
                title: "🚀 Growth (Weeks 5-8)",
                skills: ["Linked Lists", "Stacks", "Queues", "Trees"],
                outcome: "Create complex applications, solve medium problems",
                confidence: "Think in terms of data structures"
              },
              {
                phase: 3,
                title: "🏆 Mastery (Weeks 9-12)",
                skills: ["Graphs", "Dynamic Programming", "Advanced Algorithms"],
                outcome: "Ace interviews, build scalable systems",
                confidence: "Solve any programming challenge"
              }
            ]
          }
        },
        
        // Interactive elements
        activities: [
          {
            name: "🎮 DSA Detective Game",
            description: "Find DSA concepts hidden in everyday apps!",
            gameType: "Interactive Discovery",
            examples: [
              {
                app: "📱 Instagram",
                question: "How does Instagram store your feed posts?",
                answer: "Array - Each post has an index position",
                points: 10
              },
              {
                app: "🎵 Spotify",
                question: "How does your playlist connect songs?",
                answer: "Linked List - Each song points to the next",
                points: 15
              },
              {
                app: "🔙 Browser",
                question: "How does the back button work?",
                answer: "Stack - Last page visited is first to go back",
                points: 20
              },
              {
                app: "🚗 Uber",
                question: "How does Uber find the shortest route?",
                answer: "Graph algorithms - Roads are connected nodes",
                points: 25
              }
            ]
          },
          {
            name: "🏗️ Build Your First Data Structure",
            description: "Create a simple contact list using arrays",
            steps: [
              "📝 Create an empty array for contacts",
              "➕ Add your friends' names",
              "🔍 Search for a specific friend",
              "📊 Sort contacts alphabetically",
              "🎉 Celebrate your first data structure!"
            ],
            codeExample: `
              // Your first data structure!
              let myContacts = [];
              
              // Add friends
              myContacts.push("Alice");
              myContacts.push("Bob");
              myContacts.push("Charlie");
              
              // Find a friend
              let position = myContacts.indexOf("Bob");
              console.log("Bob is at position: " + position);
              
              // Sort alphabetically
              myContacts.sort();
              console.log("Sorted contacts:", myContacts);
            `
          }
        ],
        
        // Quick quiz
        quiz: {
          questions: [
            {
              q: "What's the best analogy for an Array?",
              options: ["🅿️ Parking lot", "🍽️ Stack of plates", "🚶‍♂️ Queue line", "🌳 Family tree"],
              correct: 0,
              explanation: "Arrays are like parking lots - each item has a numbered position!"
            },
            {
              q: "Which is like a Stack?",
              options: ["📚 Library shelf", "🍽️ Plate stack", "📞 Phone book", "🎵 Playlist"],
              correct: 1,
              explanation: "Stacks work like plates - you can only add/remove from the top!"
            }
          ]
        }
      },
      
      // Week 2: Arrays - The Foundation (Real Content)
      week2_arrays: {
        title: "🅿️ Arrays - Your Digital Parking Lot",
        subtitle: "The most important data structure you'll ever learn!",
        progress: { current: 2, total: 12, xp: 200 },
        
        content: {
          introduction: `
            🎯 **What's an Array?**
            
            Think of an array like a parking lot with numbered spaces:
            - Each space has a number (index): 0, 1, 2, 3...
            - Each space can hold one car (data)
            - You can quickly find any car if you know its space number!
            
            **Real Example:**
            \`\`\`javascript
            let myFriends = ["Alice", "Bob", "Charlie", "Diana"];
            //               [0]     [1]    [2]       [3]
            
            console.log(myFriends[0]); // "Alice" - First friend
            console.log(myFriends[2]); // "Charlie" - Third friend
            \`\`\`
            
            🔥 **Mind-Blowing Fact:** Arrays are used in EVERY app you love!
            - Netflix uses arrays to store your watchlist
            - Instagram uses arrays for your photo feed
            - WhatsApp uses arrays for your chat messages
          `,
          
          visualDemo: {
            title: "🎨 Interactive Array Visualizer",
            description: "See arrays come to life!",
            examples: [
              {
                name: "🅿️ Parking Lot Array",
                visual: `
                  Parking Spaces (Array):
                  [0] [1] [2] [3] [4]
                  🚗  🚙  ⬜  🚐  🏎️
                  
                  myArray[0] = "Red Car"    ← Direct access!
                  myArray[2] = "Empty"      ← Available space
                  myArray[4] = "Sports Car" ← Last position
                `,
                interaction: "Click any space to see what's parked there!"
              },
              {
                name: "📱 Instagram Feed Array",
                visual: `
                  Instagram Posts (Array):
                  [0] [1] [2] [3] [4]
                  📸  🎥  📸  📝  🎵
                  
                  posts[0] = "Photo of sunset"
                  posts[1] = "Funny video"
                  posts[2] = "Food pic"
                `,
                interaction: "Scroll through posts = Loop through array!"
              }
            ]
          },
          
          visualExample: `
            📊 **Visual Array:**
            
            Index:  [0]    [1]    [2]      [3]
            Value:  Alice  Bob    Charlie  Diana
                    ↑      ↑      ↑        ↑
                   1st    2nd    3rd      4th
            
            🔥 **Pro Tip:** Arrays start counting from 0, not 1!
          `,
          
          commonOperations: [
            {
              name: "📍 Access (Get an item)",
              code: `myFriends[1] // Gets "Bob"`,
              timeComplexity: "O(1) - Super fast!",
              analogy: "Like going directly to parking space #1"
            },
            {
              name: "➕ Add to end",
              code: `myFriends.push("Eve") // Adds "Eve" at the end`,
              timeComplexity: "O(1) - Super fast!",
              analogy: "Park in the next available space"
            },
            {
              name: "🔍 Find an item",
              code: `myFriends.indexOf("Charlie") // Returns 2`,
              timeComplexity: "O(n) - Might be slow",
              analogy: "Walk through parking lot until you find the car"
            },
            {
              name: "❌ Remove from end",
              code: `myFriends.pop() // Removes last item`,
              timeComplexity: "O(1) - Super fast!",
              analogy: "Remove car from last parking space"
            }
          ],
          
          practiceProblems: [
            {
              title: "🎯 Find the Biggest Number",
              difficulty: "Beginner",
              xp: 50,
              problem: "Given an array of numbers, find the largest one",
              example: `[3, 7, 2, 9, 1] → Answer: 9`,
              realWorld: "Finding the highest score in a game, biggest sale in a store",
              hint: "Go through each number and keep track of the biggest one you've seen",
              visualSteps: [
                "Start: biggest = 3 (first number)",
                "Check 7: 7 > 3, so biggest = 7",
                "Check 2: 2 < 7, so biggest stays 7",
                "Check 9: 9 > 7, so biggest = 9",
                "Check 1: 1 < 9, so biggest stays 9",
                "Result: 9 is the biggest!"
              ],
              solution: `
                function findMax(numbers) {
                  let biggest = numbers[0]; // Start with first number
                  
                  for (let i = 1; i < numbers.length; i++) {
                    if (numbers[i] > biggest) {
                      biggest = numbers[i]; // Found a bigger number!
                    }
                  }
                  
                  return biggest;
                }
                
                // Test it out!
                console.log(findMax([3, 7, 2, 9, 1])); // Output: 9
              `,
              testCases: [
                { input: "[1, 5, 3, 9, 2]", expected: "9" },
                { input: "[10, 10, 10]", expected: "10" },
                { input: "[100]", expected: "100" }
              ]
            },
            {
              title: "🔄 Reverse an Array",
              difficulty: "Beginner",
              xp: 75,
              problem: "Flip an array backwards",
              example: `["a", "b", "c"] → ["c", "b", "a"]`,
              realWorld: "Undo button, reverse playlist, flip image",
              hint: "Swap first with last, second with second-to-last, etc.",
              visualSteps: [
                "Original: [a, b, c, d]",
                "Swap a ↔ d: [d, b, c, a]",
                "Swap b ↔ c: [d, c, b, a]",
                "Done! Array is reversed"
              ],
              solution: `
                function reverseArray(arr) {
                  let left = 0;
                  let right = arr.length - 1;
                  
                  while (left < right) {
                    // Swap elements
                    let temp = arr[left];
                    arr[left] = arr[right];
                    arr[right] = temp;
                    
                    left++;
                    right--;
                  }
                  
                  return arr;
                }
                
                // Test it!
                console.log(reverseArray(["a", "b", "c"])); // ["c", "b", "a"]
              `,
              testCases: [
                { input: '["hello", "world"]', expected: '["world", "hello"]' },
                { input: "[1, 2, 3, 4, 5]", expected: "[5, 4, 3, 2, 1]" }
              ]
            },
            {
              title: "🔍 Two Sum Challenge",
              difficulty: "Intermediate",
              xp: 100,
              problem: "Find two numbers that add up to a target",
              example: `[2, 7, 11, 15], target = 9 → Answer: [0, 1] (2 + 7 = 9)`,
              realWorld: "Budget planning, recipe ingredients, team pairing",
              hint: "For each number, check if (target - number) exists in the array",
              solution: `
                function twoSum(nums, target) {
                  for (let i = 0; i < nums.length; i++) {
                    for (let j = i + 1; j < nums.length; j++) {
                      if (nums[i] + nums[j] === target) {
                        return [i, j]; // Return indices
                      }
                    }
                  }
                  return []; // No solution found
                }
                
                // Test it!
                console.log(twoSum([2, 7, 11, 15], 9)); // [0, 1]
              `,
              testCases: [
                { input: "[3, 2, 4], target = 6", expected: "[1, 2]" },
                { input: "[3, 3], target = 6", expected: "[0, 1]" }
              ]
            }
          ],
          
          miniGames: [
            {
              name: "🎯 Array Archer",
              description: "Shoot arrows at array elements!",
              objective: "Hit the correct array index to score points",
              levels: [
                { level: 1, task: "Hit index 2", array: "[🍎, 🍌, 🍊, 🍇]", target: "🍊" },
                { level: 2, task: "Hit the largest number", array: "[3, 7, 1, 9, 2]", target: "9" },
                { level: 3, task: "Hit the first vowel", array: "['b', 'a', 'c', 'e']", target: "'a'" }
              ]
            },
            {
              name: "🏁 Speed Sorting Race",
              description: "Sort arrays as fast as possible!",
              challenge: "Beat the computer in sorting speed",
              arrays: [
                "[5, 2, 8, 1, 9]",
                "['zebra', 'apple', 'cat']",
                "[100, 50, 75, 25]"
              ]
            }
          ]
        },
        
        // Fun activities
        activities: [
          {
            name: "🎮 Array Adventure Game",
            description: "Navigate through an array to collect treasures!",
            gameRules: [
              "You start at index 0",
              "Use commands: moveRight(), moveLeft(), collect()",
              "Collect all treasures to win!",
              "Don't go out of bounds!"
            ],
            codeExample: `
              let treasures = ["💎", "🏆", "⭐", "🎁"];
              let position = 0;
              
              function moveRight() {
                if (position < treasures.length - 1) {
                  position++;
                  console.log("Moved to position " + position);
                } else {
                  console.log("Can't move right - at the end!");
                }
              }
              
              function collect() {
                console.log("Collected: " + treasures[position]);
              }
            `
          }
        ]
      },
      
      // Week 3: Strings - Text Processing (Real Content)
      week3_strings: {
        title: "📝 Strings - Playing with Words",
        subtitle: "Text is just an array of characters!",
        
        content: {
          introduction: `
            🎯 **What's a String?**
            
            A string is like a sentence made of individual letters:
            - Each letter has a position (index)
            - You can read, change, or rearrange letters
            - Perfect for processing text, names, messages!
            
            **Real Example:**
            \`\`\`javascript
            let message = "Hello";
            //             [0][1][2][3][4]
            //              H  e  l  l  o
            
            console.log(message[0]); // "H"
            console.log(message.length); // 5
            \`\`\`
          `,
          
          commonMethods: [
            {
              name: "📏 Length",
              code: `"Hello".length // Returns 5`,
              use: "Count characters in a password, tweet, etc."
            },
            {
              name: "🔍 Find text",
              code: `"Hello World".indexOf("World") // Returns 6`,
              use: "Search for keywords in documents"
            },
            {
              name: "✂️ Cut text",
              code: `"Hello World".substring(0, 5) // Returns "Hello"`,
              use: "Get first name from full name"
            },
            {
              name: "🔄 Replace text",
              code: `"Hello World".replace("World", "Universe") // "Hello Universe"`,
              use: "Fix typos, update content"
            },
            {
              name: "📝 Change case",
              code: `"hello".toUpperCase() // "HELLO"`,
              use: "Format names, create usernames"
            }
          ],
          
          practiceProblems: [
            {
              title: "🔍 Is it a Palindrome?",
              problem: "Check if a word reads the same forwards and backwards",
              examples: ["racecar → true", "hello → false", "madam → true"],
              hint: "Compare first letter with last, second with second-to-last, etc.",
              solution: `
                function isPalindrome(word) {
                  word = word.toLowerCase(); // Handle case
                  
                  let left = 0;
                  let right = word.length - 1;
                  
                  while (left < right) {
                    if (word[left] !== word[right]) {
                      return false; // Not a palindrome
                    }
                    left++;
                    right--;
                  }
                  
                  return true; // It's a palindrome!
                }
              `
            },
            {
              title: "🔢 Count Vowels",
              problem: "Count how many vowels (a, e, i, o, u) are in a word",
              examples: ["hello → 2", "programming → 3", "xyz → 0"],
              solution: `
                function countVowels(word) {
                  let vowels = "aeiouAEIOU";
                  let count = 0;
                  
                  for (let i = 0; i < word.length; i++) {
                    if (vowels.includes(word[i])) {
                      count++;
                    }
                  }
                  
                  return count;
                }
              `
            }
          ]
        }
      }
    },
    
    // 🚀 INTERMEDIATE CONTENT
    intermediate: {
      
      // Linked Lists with Train Analogy
      linkedLists: {
        title: "🚂 Linked Lists - The Data Train",
        subtitle: "Connect your data like train cars!",
        
        content: {
          introduction: `
            🎯 **What's a Linked List?**
            
            Imagine a train with cars connected together:
            - Each car (node) holds passengers (data)
            - Each car is connected to the next car (pointer)
            - The engine (head) leads the whole train
            - The last car (tail) has no connection after it
            
            **Unlike arrays, linked lists can grow and shrink easily!**
            
            \`\`\`javascript
            // Array: Fixed parking lot
            [Data1][Data2][Data3][Data4] // Fixed size
            
            // Linked List: Flexible train
            [Data1]→[Data2]→[Data3]→[Data4]→null // Can add/remove cars
            \`\`\`
          `,
          
          visualExample: `
            🚂 **Visual Linked List:**
            
            Head → [Alice|→] → [Bob|→] → [Charlie|null]
                    ↑           ↑         ↑
                  Node 1      Node 2    Node 3 (Tail)
            
            Each node contains:
            - 📦 Data (the passenger)
            - ➡️ Next pointer (connection to next car)
          `,
          
          advantages: [
            "✅ **Dynamic size** - Add/remove elements easily",
            "✅ **Memory efficient** - Only use what you need",
            "✅ **Fast insertion** - Add new elements quickly"
          ],
          
          disadvantages: [
            "❌ **No random access** - Can't jump to middle directly",
            "❌ **Extra memory** - Need space for pointers",
            "❌ **Sequential access** - Must start from beginning"
          ],
          
          implementation: `
            // Create a simple node
            class Node {
              constructor(data) {
                this.data = data;
                this.next = null;
              }
            }
            
            // Create a linked list
            class LinkedList {
              constructor() {
                this.head = null;
              }
              
              // Add to beginning (like adding engine car)
              addFirst(data) {
                let newNode = new Node(data);
                newNode.next = this.head;
                this.head = newNode;
              }
              
              // Display the train
              display() {
                let current = this.head;
                let result = "";
                
                while (current !== null) {
                  result += current.data + " → ";
                  current = current.next;
                }
                
                return result + "null";
              }
            }
          `
        }
      }
    }
  },
  
  // 💪 PRACTICE - Real Coding Exercises
  practice: {
    
    // Beginner Practice Labs
    beginner: {
      
      arrayLab: {
        title: "🧪 Array Mastery Lab",
        description: "10 hands-on exercises to master arrays",
        
        exercises: [
          {
            id: 1,
            title: "🔍 Find the Missing Number",
            difficulty: "Easy",
            problem: `
              You have an array of numbers from 1 to 10, but one number is missing.
              Find which number is missing!
              
              Example: [1, 2, 4, 5, 6, 7, 8, 9, 10] → Missing: 3
            `,
            starterCode: `
              function findMissing(numbers) {
                // Your code here
                // Hint: What should the sum be? What is the actual sum?
              }
              
              // Test it
              console.log(findMissing([1, 2, 4, 5, 6, 7, 8, 9, 10])); // Should return 3
            `,
            solution: `
              function findMissing(numbers) {
                let expectedSum = 55; // Sum of 1+2+3+...+10
                let actualSum = 0;
                
                for (let i = 0; i < numbers.length; i++) {
                  actualSum += numbers[i];
                }
                
                return expectedSum - actualSum;
              }
            `,
            explanation: "We calculate what the sum should be (55) and subtract the actual sum to find the missing number!"
          },
          
          {
            id: 2,
            title: "🔄 Rotate Array",
            difficulty: "Medium",
            problem: `
              Rotate an array to the right by k steps.
              
              Example: [1, 2, 3, 4, 5] rotated by 2 → [4, 5, 1, 2, 3]
            `,
            starterCode: `
              function rotateArray(nums, k) {
                // Your code here
                // Hint: What happens to the last k elements?
              }
              
              // Test it
              console.log(rotateArray([1, 2, 3, 4, 5], 2)); // [4, 5, 1, 2, 3]
            `,
            solution: `
              function rotateArray(nums, k) {
                let n = nums.length;
                k = k % n; // Handle k > n
                
                // Take last k elements and put them at front
                let rotated = nums.slice(-k).concat(nums.slice(0, -k));
                return rotated;
              }
            `,
            explanation: "We take the last k elements and move them to the front!"
          }
        ]
      }
    }
  },
  
  // 🎮 PLAY - Interactive Games
  play: {
    
    games: [
      {
        name: "🎯 Array Archer",
        description: "Shoot arrows at array elements to solve puzzles!",
        
        levels: [
          {
            level: 1,
            title: "🏹 Basic Targeting",
            objective: "Hit the largest number in the array",
            array: [3, 7, 2, 9, 1],
            target: 9,
            hint: "Look for the biggest number!",
            code: `
              // Your mission: Find index of largest element
              function findLargestIndex(arr) {
                let maxIndex = 0;
                for (let i = 1; i < arr.length; i++) {
                  if (arr[i] > arr[maxIndex]) {
                    maxIndex = i;
                  }
                }
                return maxIndex;
              }
            `
          },
          
          {
            level: 2,
            title: "🎯 Double Shot",
            objective: "Find two numbers that add up to the target",
            array: [2, 7, 11, 15],
            target: 9,
            answer: [0, 1], // indices of 2 and 7
            hint: "2 + 7 = 9!"
          }
        ]
      },
      
      {
        name: "🧩 String Detective",
        description: "Solve mysteries using string manipulation!",
        
        cases: [
          {
            case: 1,
            title: "🔍 The Palindrome Mystery",
            story: "A secret message was found, but it only makes sense if it reads the same forwards and backwards!",
            clue: "racecar",
            objective: "Determine if this is a valid secret message (palindrome)",
            solution: true,
            code: `
              function isPalindrome(str) {
                str = str.toLowerCase();
                return str === str.split('').reverse().join('');
              }
            `
          }
        ]
      }
    ],
    
    quizzes: [
      {
        name: "🧠 DSA Brain Teaser",
        questions: [
          {
            question: "What's the time complexity of accessing an array element by index?",
            options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
            correct: 0,
            explanation: "Array access is O(1) because we can jump directly to any index - like going to a specific parking space!"
          },
          {
            question: "Which data structure works like a stack of plates?",
            options: ["Array", "Queue", "Stack", "Tree"],
            correct: 2,
            explanation: "A stack follows LIFO (Last In, First Out) - just like plates where you can only add/remove from the top!"
          }
        ]
      }
    ]
  },
  
  // 🚀 BUILD - Real Projects
  build: {
    
    projects: [
      {
        name: "📚 Smart Library Manager",
        description: "Build a digital library using arrays and search algorithms",
        difficulty: "Beginner",
        timeEstimate: "2-3 hours",
        
        features: [
          "📖 Add/remove books from collection",
          "🔍 Search books by title or author",
          "📊 Sort books alphabetically",
          "⭐ Rate books and show favorites",
          "💾 Save library to browser storage"
        ],
        
        techStack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
        
        stepByStep: [
          {
            step: 1,
            title: "🏗️ Create the HTML Structure",
            code: `
              <!DOCTYPE html>
              <html>
              <head>
                <title>My Smart Library</title>
                <link rel="stylesheet" href="style.css">
              </head>
              <body>
                <div class="container">
                  <h1>📚 My Smart Library</h1>
                  
                  <!-- Add Book Form -->
                  <div class="add-book">
                    <input type="text" id="bookTitle" placeholder="Book Title">
                    <input type="text" id="bookAuthor" placeholder="Author">
                    <button onclick="addBook()">Add Book</button>
                  </div>
                  
                  <!-- Search -->
                  <div class="search">
                    <input type="text" id="searchInput" placeholder="Search books...">
                    <button onclick="searchBooks()">🔍 Search</button>
                  </div>
                  
                  <!-- Book List -->
                  <div id="bookList"></div>
                </div>
                
                <script src="script.js"></script>
              </body>
              </html>
            `
          },
          
          {
            step: 2,
            title: "🎨 Style with CSS",
            code: `
              .container {
                max-width: 800px;
                margin: 0 auto;
                padding: 20px;
                font-family: Arial, sans-serif;
              }
              
              .add-book, .search {
                margin: 20px 0;
                padding: 20px;
                background: #f5f5f5;
                border-radius: 8px;
              }
              
              input {
                padding: 10px;
                margin: 5px;
                border: 1px solid #ddd;
                border-radius: 4px;
              }
              
              button {
                padding: 10px 20px;
                background: #007bff;
                color: white;
                border: none;
                border-radius: 4px;
                cursor: pointer;
              }
              
              .book-item {
                padding: 15px;
                margin: 10px 0;
                background: white;
                border-left: 4px solid #007bff;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
              }
            `
          },
          
          {
            step: 3,
            title: "⚡ Add JavaScript Functionality",
            code: `
              // Our book collection (array)
              let books = [];
              
              // Add a new book
              function addBook() {
                let title = document.getElementById('bookTitle').value;
                let author = document.getElementById('bookAuthor').value;
                
                if (title && author) {
                  books.push({
                    title: title,
                    author: author,
                    id: Date.now() // Simple ID
                  });
                  
                  displayBooks();
                  clearInputs();
                  saveToStorage();
                }
              }
              
              // Display all books
              function displayBooks() {
                let bookList = document.getElementById('bookList');
                bookList.innerHTML = '';
                
                books.forEach(book => {
                  bookList.innerHTML += \`
                    <div class="book-item">
                      <h3>\${book.title}</h3>
                      <p>by \${book.author}</p>
                      <button onclick="removeBook(\${book.id})">Remove</button>
                    </div>
                  \`;
                });
              }
              
              // Search books (linear search algorithm)
              function searchBooks() {
                let searchTerm = document.getElementById('searchInput').value.toLowerCase();
                let results = [];
                
                // Linear search through books array
                for (let i = 0; i < books.length; i++) {
                  if (books[i].title.toLowerCase().includes(searchTerm) || 
                      books[i].author.toLowerCase().includes(searchTerm)) {
                    results.push(books[i]);
                  }
                }
                
                displaySearchResults(results);
              }
              
              // Save to browser storage
              function saveToStorage() {
                localStorage.setItem('myBooks', JSON.stringify(books));
              }
              
              // Load from storage on page load
              window.onload = function() {
                let saved = localStorage.getItem('myBooks');
                if (saved) {
                  books = JSON.parse(saved);
                  displayBooks();
                }
              }
            `
          }
        ],
        
        challenges: [
          "🎯 Add book ratings (1-5 stars)",
          "📊 Sort books by title or author",
          "🏷️ Add categories/genres",
          "📈 Show reading statistics",
          "🔄 Add edit book functionality"
        ],
        
        learningOutcomes: [
          "✅ Understand arrays and how to manipulate them",
          "✅ Implement linear search algorithm",
          "✅ Work with objects and JSON",
          "✅ Use browser localStorage",
          "✅ Build a complete functional application"
        ]
      }
    ]
  },
  
  // ⚡ HELP - Support Resources
  help: {
    
    quickReference: [
      {
        name: "🚀 Array Quick Reference",
        content: `
          **Common Array Methods:**
          
          📍 **Access:** arr[index]
          ➕ **Add to end:** arr.push(item)
          ❌ **Remove from end:** arr.pop()
          🔍 **Find:** arr.indexOf(item)
          📏 **Length:** arr.length
          🔄 **Loop:** for(let i = 0; i < arr.length; i++)
          
          **Time Complexities:**
          - Access: O(1) ⚡ Super fast
          - Search: O(n) 🐌 Might be slow
          - Insert/Delete at end: O(1) ⚡ Super fast
          - Insert/Delete at beginning: O(n) 🐌 Slow
        `
      },
      
      {
        name: "🧠 Problem-Solving Framework",
        content: `
          **When you're stuck, follow UMPIRE:**
          
          🎯 **U**nderstand - What exactly is the problem asking?
          🗺️ **M**atch - Have I seen a similar problem before?
          📋 **P**lan - What's my step-by-step approach?
          🔧 **I**mplement - Write the code
          📊 **R**eview - Does it work? Can I optimize?
          🔍 **E**valuate - What's the time/space complexity?
        `
      }
    ],
    
    commonErrors: [
      {
        error: "Array index out of bounds",
        example: "arr[10] when arr.length is 5",
        solution: "Always check: if (index < arr.length)",
        prevention: "Use arr.length - 1 for last element"
      },
      {
        error: "Off-by-one errors in loops",
        example: "for (i = 0; i <= arr.length; i++)",
        solution: "Use < instead of <=",
        prevention: "Remember: arrays are 0-indexed"
      }
    ],
    
    studyTips: [
      "🎯 **Start small** - Master arrays before moving to trees",
      "💪 **Practice daily** - Even 15 minutes helps",
      "🎨 **Visualize** - Draw diagrams for complex problems",
      "🗣️ **Explain out loud** - Teach concepts to others",
      "🔄 **Review mistakes** - Learn from every error"
    ]
  }
}

export default dsaActualContent