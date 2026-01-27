// 🎯 DSA ENHANCED CONTENT - Clean & Comprehensive
// AI-generated content with student-focused design

export const dsaEnhancedContent = {
  
  // 📚 LEARN - Comprehensive Learning Materials
  learn: {
    
    beginner: {
      
      // Week 1: DSA Introduction
      week1_dsa_intro: {
        title: "🤔 What is DSA?",
        subtitle: "Your journey into efficient programming starts here!",
        
        content: {
          story: `
            🏠 **Imagine your room is completely disorganized...**
            
            Your clothes are scattered everywhere, books are on the floor, and you spend 30 minutes every morning just looking for your favorite shirt! Sound familiar? 😅
            
            Now imagine you organize everything systematically:
            - 👕 **Clothes in wardrobe** (sorted by type: shirts, pants, jackets)
            - 📚 **Books on shelves** (alphabetically by author)  
            - 🎮 **Games in labeled boxes** (by genre: action, puzzle, sports)
            - 📱 **Electronics in drawer** (each in designated compartment)
            
            **This is exactly what Data Structures do for computers!**
            
            🧠 **Data Structures** = Different ways to organize information efficiently
            ⚡ **Algorithms** = Step-by-step instructions to find, modify, or use that information
            
            **Real-World Example:**
            - Your phone's contact list = **Data Structure** (organized alphabetical list)
            - Searching for "Mom" = **Algorithm** (binary search through sorted contacts)
            - Adding new contact = **Algorithm** (insert in correct alphabetical position)
            
            🎯 **Mind-Blowing Fact:** Every app you use relies on DSA!
            - 📱 Instagram feed = Array of posts with efficient loading algorithms
            - 🎵 Spotify recommendations = Graph algorithms analyzing your music taste
            - 🗺️ Google Maps routes = Dijkstra's algorithm on road networks
            - 🔍 Google search = Complex indexing with hash tables and trees
          `,
          
          analogies: [
            {
              concept: "Array",
              analogy: "🅿️ Parking lot with numbered spaces",
              explanation: "Each car (data) has a specific numbered spot (index). You can instantly go to space #5 without checking spaces 1-4 first!"
            },
            {
              concept: "Stack",
              analogy: "🍽️ Stack of plates in cafeteria",
              explanation: "You can only add plates to the top and take plates from the top. Last plate added is the first one taken (LIFO)."
            },
            {
              concept: "Queue",
              analogy: "🚶‍♂️ Line at McDonald's drive-through",
              explanation: "First person in line gets served first. Fair and orderly - no cutting in line! (FIFO)."
            },
            {
              concept: "Tree",
              analogy: "👨‍👩‍👧‍👦 Family tree or company hierarchy",
              explanation: "CEO at top, managers below, employees under them. Clear parent-child relationships."
            },
            {
              concept: "Graph",
              analogy: "🗺️ City road network",
              explanation: "Cities connected by roads, multiple paths between destinations. Complex networks everywhere."
            },
            {
              concept: "Hash Table",
              analogy: "📚 Library card catalog",
              explanation: "Instead of searching every book, use catalog to instantly find exact shelf location."
            }
          ],
          
          whyItMatters: [
            "💰 **Land high-paying jobs** - FAANG companies require DSA knowledge (Average: $150,000+)",
            "🧠 **Think like a computer scientist** - Break complex problems into manageable pieces", 
            "⚡ **Write lightning-fast code** - Apps won't crash, freeze, or frustrate users",
            "🎯 **Solve real-world problems** - Netflix recommendations, GPS navigation, search engines",
            "🚀 **Build scalable applications** - Handle millions of users like Instagram and TikTok",
            "💡 **Become an elite problem solver** - Systematic thinking and optimization skills",
            "🏆 **Ace technical interviews** - 90% of coding interviews focus on DSA",
            "🌟 **Stand out from other developers** - Most avoid DSA, making you incredibly valuable"
          ],
          
          realWorldApps: [
            {
              app: "🎬 Netflix",
              dsaUsed: "Recommendation algorithms, content delivery optimization",
              impact: "Suggests perfect movies using collaborative filtering"
            },
            {
              app: "🗺️ Google Maps", 
              dsaUsed: "Graph algorithms (Dijkstra's, A*), spatial data structures",
              impact: "Finds fastest route among billions of paths in milliseconds"
            },
            {
              app: "📱 Instagram",
              dsaUsed: "Hash tables for users, arrays for feeds, trees for comments",
              impact: "Loads personalized feed instantly from millions of posts"
            },
            {
              app: "🎵 Spotify",
              dsaUsed: "Linked lists for playlists, graphs for recommendations",
              impact: "Creates perfect playlists and discovers new music"
            }
          ]
        },
        
        activities: [
          {
            name: "🎮 DSA Detective Challenge",
            description: "Discover hidden DSA concepts in your favorite apps!",
            examples: [
              {
                app: "📱 Instagram Stories",
                question: "How does Instagram store and display stories in order?",
                answer: "Circular Array - Stories in circular buffer, auto-removing old ones",
                points: 15
              },
              {
                app: "🎵 Spotify Queue",
                question: "How does Spotify manage your song queue?",
                answer: "Queue - Songs added to end, played from front (FIFO)",
                points: 20
              },
              {
                app: "🔙 Browser Back Button",
                question: "How does browser remember previous pages?",
                answer: "Stack - Recent page on top, back button pops from stack",
                points: 25
              }
            ]
          }
        ],
        
        quiz: {
          questions: [
            {
              q: "Which data structure is best for implementing 'undo' in a text editor?",
              options: ["Array", "Stack", "Queue", "Tree"],
              correct: 1,
              explanation: "Stack is perfect for 'undo' because last action should be first undone (LIFO)."
            },
            {
              q: "What's the time complexity of accessing an array element by index?",
              options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
              correct: 0,
              explanation: "Array access is O(1) - you can jump directly to any index instantly!"
            }
          ]
        }
      },
      
      // Week 2: Arrays
      week2_arrays: {
        title: "🅿️ Arrays - Your Digital Parking Lot",
        subtitle: "The foundation of all programming - master this first!",
        
        content: {
          introduction: `
            🎯 **What's an Array?**
            
            Think of an array like a parking lot with numbered spaces:
            - Each space has a number (index): 0, 1, 2, 3...
            - Each space holds one car (data)
            - You can instantly find any car if you know its space number!
            
            **JavaScript Example:**
            let myFriends = ["Alice", "Bob", "Charlie", "Diana"];
            //               [0]     [1]    [2]       [3]
            
            console.log(myFriends[0]); // "Alice" - First friend
            console.log(myFriends[2]); // "Charlie" - Third friend
            
            🔥 **Amazing Fact:** Arrays power every app you love!
            - Netflix uses arrays to store your watchlist
            - Instagram uses arrays for your photo feed
            - WhatsApp uses arrays for chat messages
          `,
          
          commonOperations: [
            {
              name: "📍 Access Element",
              code: "myFriends[1] // Gets 'Bob'",
              timeComplexity: "O(1) - Instant!",
              analogy: "Going directly to parking space #1"
            },
            {
              name: "➕ Add to End",
              code: "myFriends.push('Eve') // Adds 'Eve' at end",
              timeComplexity: "O(1) - Super fast!",
              analogy: "Park in next available space"
            },
            {
              name: "🔍 Find Element",
              code: "myFriends.indexOf('Charlie') // Returns 2",
              timeComplexity: "O(n) - Might be slow",
              analogy: "Walk through parking lot to find car"
            },
            {
              name: "❌ Remove from End",
              code: "myFriends.pop() // Removes last item",
              timeComplexity: "O(1) - Instant!",
              analogy: "Remove car from last space"
            }
          ],
          
          practiceProblems: [
            {
              title: "🎯 Find the Biggest Number",
              difficulty: "Beginner",
              problem: "Given an array of numbers, find the largest one",
              example: "[3, 7, 2, 9, 1] → Answer: 9",
              realWorld: "Finding highest score in game, biggest sale in store",
              hint: "Go through each number, keep track of biggest seen so far",
              solution: `
                function findMax(numbers) {
                  let biggest = numbers[0]; // Start with first number
                  
                  for (let i = 1; i < numbers.length; i++) {
                    if (numbers[i] > biggest) {
                      biggest = numbers[i]; // Found bigger number!
                    }
                  }
                  
                  return biggest;
                }
                
                // Test it!
                console.log(findMax([3, 7, 2, 9, 1])); // Output: 9
              `
            },
            {
              title: "🔄 Reverse an Array",
              difficulty: "Beginner", 
              problem: "Flip an array backwards",
              example: "['a', 'b', 'c'] → ['c', 'b', 'a']",
              realWorld: "Undo button, reverse playlist, flip image",
              hint: "Swap first with last, second with second-to-last",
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
                console.log(reverseArray(['a', 'b', 'c'])); // ['c', 'b', 'a']
              `
            }
          ]
        }
      },
      
      // Week 3: Strings
      week3_strings: {
        title: "📝 Strings - Playing with Text",
        subtitle: "Master text processing like a pro!",
        
        content: {
          introduction: `
            🎯 **What's a String?**
            
            A string is like a sentence made of individual letters:
            - Each letter has a position (index)
            - You can read, change, or rearrange letters
            - Perfect for processing text, names, messages!
            
            **JavaScript Example:**
            let message = "Hello";
            //             [0][1][2][3][4]
            //              H  e  l  l  o
            
            console.log(message[0]); // "H"
            console.log(message.length); // 5
          `,
          
          commonMethods: [
            {
              name: "📏 Length",
              code: '"Hello".length // Returns 5',
              use: "Count characters in password, tweet, etc."
            },
            {
              name: "🔍 Find Text",
              code: '"Hello World".indexOf("World") // Returns 6',
              use: "Search for keywords in documents"
            },
            {
              name: "✂️ Cut Text",
              code: '"Hello World".substring(0, 5) // Returns "Hello"',
              use: "Get first name from full name"
            },
            {
              name: "🔄 Replace Text",
              code: '"Hello World".replace("World", "Universe")',
              use: "Fix typos, update content"
            }
          ],
          
          practiceProblems: [
            {
              title: "🔍 Is it a Palindrome?",
              problem: "Check if word reads same forwards and backwards",
              examples: ["racecar → true", "hello → false", "madam → true"],
              solution: `
                function isPalindrome(word) {
                  word = word.toLowerCase();
                  let left = 0;
                  let right = word.length - 1;
                  
                  while (left < right) {
                    if (word[left] !== word[right]) {
                      return false;
                    }
                    left++;
                    right--;
                  }
                  
                  return true;
                }
              `
            },
            {
              title: "🔢 Count Vowels",
              problem: "Count vowels (a, e, i, o, u) in a word",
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
    }
  },
  
  // 💪 PRACTICE - Hands-on Coding
  practice: {
    beginner: {
      arrayLab: {
        title: "🧪 Array Mastery Lab",
        description: "Master arrays through hands-on practice",
        exercises: [
          {
            id: 1,
            title: "🔍 Find Missing Number",
            difficulty: "Easy",
            problem: "Array has numbers 1-10, but one is missing. Find it!",
            example: "[1, 2, 4, 5, 6, 7, 8, 9, 10] → Missing: 3",
            starterCode: `
              function findMissing(numbers) {
                // Your code here
                // Hint: Sum should be 55, what's actual sum?
              }
              
              console.log(findMissing([1, 2, 4, 5, 6, 7, 8, 9, 10]));
            `,
            solution: `
              function findMissing(numbers) {
                let expectedSum = 55; // 1+2+3+...+10 = 55
                let actualSum = 0;
                
                for (let i = 0; i < numbers.length; i++) {
                  actualSum += numbers[i];
                }
                
                return expectedSum - actualSum;
              }
            `,
            explanation: "Calculate expected sum (55) and subtract actual sum to find missing number!"
          },
          {
            id: 2,
            title: "🔄 Rotate Array",
            difficulty: "Medium",
            problem: "Rotate array to right by k steps",
            example: "[1, 2, 3, 4, 5] rotated by 2 → [4, 5, 1, 2, 3]",
            starterCode: `
              function rotateArray(nums, k) {
                // Your code here
                // Hint: What happens to last k elements?
              }
              
              console.log(rotateArray([1, 2, 3, 4, 5], 2));
            `,
            solution: `
              function rotateArray(nums, k) {
                let n = nums.length;
                k = k % n; // Handle k > n
                
                // Take last k elements and put at front
                return nums.slice(-k).concat(nums.slice(0, -k));
              }
            `,
            explanation: "Take last k elements and move them to the front of array!"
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
            objective: "Hit the largest number",
            array: [3, 7, 2, 9, 1],
            target: 9
          },
          {
            level: 2,
            title: "🎯 Double Shot", 
            objective: "Find two numbers that sum to target",
            array: [2, 7, 11, 15],
            target: 9
          }
        ]
      },
      {
        name: "🧩 String Detective",
        description: "Solve mysteries using string manipulation!",
        cases: [
          {
            case: 1,
            title: "🔍 Palindrome Mystery",
            story: "Secret message only makes sense if it reads same forwards and backwards!",
            clue: "racecar"
          }
        ]
      }
    ],
    
    quizzes: [
      {
        name: "🧠 DSA Brain Teaser",
        questions: [
          {
            question: "What's time complexity of array access by index?",
            options: ["O(1)", "O(n)", "O(log n)", "O(n²)"],
            correct: 0,
            explanation: "Array access is O(1) - jump directly to any index!"
          },
          {
            question: "Which data structure works like stack of plates?",
            options: ["Array", "Queue", "Stack", "Tree"],
            correct: 2,
            explanation: "Stack follows LIFO - Last In, First Out, like plates!"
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
        description: "Build digital library using arrays and search algorithms",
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
            title: "🏗️ Create HTML Structure",
            code: `
              <!DOCTYPE html>
              <html>
              <head>
                <title>Smart Library</title>
              </head>
              <body>
                <h1>📚 My Smart Library</h1>
                <input type="text" id="bookTitle" placeholder="Book Title">
                <input type="text" id="bookAuthor" placeholder="Author">
                <button onclick="addBook()">Add Book</button>
                <div id="bookList"></div>
              </body>
              </html>
            `
          },
          {
            step: 2,
            title: "⚡ Add JavaScript Logic",
            code: `
              let books = []; // Our array data structure
              
              function addBook() {
                let title = document.getElementById('bookTitle').value;
                let author = document.getElementById('bookAuthor').value;
                
                books.push({title, author});
                displayBooks();
              }
              
              function displayBooks() {
                let bookList = document.getElementById('bookList');
                bookList.innerHTML = '';
                
                books.forEach(book => {
                  bookList.innerHTML += \`
                    <div>\${book.title} by \${book.author}</div>
                  \`;
                });
              }
            `
          }
        ],
        learningOutcomes: [
          "✅ Understand arrays in practice",
          "✅ Implement search algorithms", 
          "✅ Work with DOM manipulation",
          "✅ Build complete functional app"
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
          
          📍 Access: arr[index]
          ➕ Add to end: arr.push(item)
          ❌ Remove from end: arr.pop()
          🔍 Find: arr.indexOf(item)
          📏 Length: arr.length
          🔄 Loop: for(let i = 0; i < arr.length; i++)
          
          **Time Complexities:**
          - Access: O(1) ⚡ Super fast
          - Search: O(n) 🐌 Might be slow
          - Insert/Delete at end: O(1) ⚡ Super fast
        `
      },
      {
        name: "🧠 Problem-Solving Framework",
        content: `
          **UMPIRE Method:**
          
          🎯 **U**nderstand - What's the problem asking?
          🗺️ **M**atch - Seen similar problem before?
          📋 **P**lan - Step-by-step approach
          🔧 **I**mplement - Write the code
          📊 **R**eview - Does it work? Optimize?
          🔍 **E**valuate - Time/space complexity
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
      "🎯 **Start small** - Master arrays before trees",
      "💪 **Practice daily** - Even 15 minutes helps",
      "🎨 **Visualize** - Draw diagrams for problems",
      "🗣️ **Explain aloud** - Teach concepts to others",
      "🔄 **Review mistakes** - Learn from every error"
    ]
  }
}

export default dsaEnhancedContent