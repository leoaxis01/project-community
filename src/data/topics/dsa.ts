// Data Structures & Algorithms - Complete Resource Collection

export const dsaResources = [
  // ========== NOTES (6) ==========
  {
    id: 'dsa-note-1',
    title: '📚 DSA Fundamentals',
    content: `# Data Structures & Algorithms Introduction

## Why DSA? 🎯
Foundation for efficient problem-solving and coding interviews!

## Time Complexity (Big O) ⏱️
- **O(1)** - Constant: Array access
- **O(log n)** - Logarithmic: Binary search
- **O(n)** - Linear: Loop through array
- **O(n log n)** - Linearithmic: Merge sort
- **O(n²)** - Quadratic: Nested loops
- **O(2ⁿ)** - Exponential: Recursive fibonacci

## Space Complexity 💾
Memory used by algorithm relative to input size

## Common Data Structures 📦
1. Arrays
2. Linked Lists
3. Stacks
4. Queues
5. Trees
6. Graphs
7. Hash Tables
8. Heaps

## Algorithm Categories 🔍
- Sorting
- Searching
- Dynamic Programming
- Greedy
- Divide & Conquer
- Backtracking`,
    type: 'notes',
    topic: 'DSA',
    status: 'approved',
    upvotes: 1245,
    downvotes: 28,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '15 min',
    tags: ['dsa', 'algorithms', 'data-structures']
  },

  {
    id: 'dsa-note-2',
    title: '🔗 Arrays & Linked Lists',
    content: `# Arrays and Linked Lists

## Arrays 📊
\`\`\`javascript
// Array operations
const arr = [1, 2, 3, 4, 5];

// Access: O(1)
console.log(arr[2]); // 3

// Insert at end: O(1)
arr.push(6);

// Insert at beginning: O(n)
arr.unshift(0);

// Delete: O(n)
arr.splice(2, 1);

// Search: O(n)
arr.indexOf(4);
\`\`\`

## Linked List Implementation 🔗
\`\`\`javascript
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  // Insert at beginning: O(1)
  insertFirst(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
  }

  // Insert at end: O(n)
  insertLast(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next) {
      current = current.next;
    }
    current.next = newNode;
  }

  // Delete node: O(n)
  delete(data) {
    if (!this.head) return;
    if (this.head.data === data) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;
    while (current.next) {
      if (current.next.data === data) {
        current.next = current.next.next;
        return;
      }
      current = current.next;
    }
  }

  // Print list
  print() {
    let current = this.head;
    while (current) {
      console.log(current.data);
      current = current.next;
    }
  }
}
\`\`\`

## Comparison 📋
| Operation | Array | Linked List |
|-----------|-------|-------------|
| Access | O(1) | O(n) |
| Insert (start) | O(n) | O(1) |
| Insert (end) | O(1) | O(n) |
| Delete | O(n) | O(n) |
| Search | O(n) | O(n) |`,
    type: 'notes',
    topic: 'DSA',
    status: 'approved',
    upvotes: 987,
    downvotes: 23,
    created_at: '2024-01-19',
    difficulty: 'beginner',
    readTime: '20 min',
    tags: ['arrays', 'linked-lists', 'data-structures']
  },

  // ========== LABS (5) ==========
  {
    id: 'dsa-lab-1',
    title: '🧪 Implement Binary Search',
    content: `# Binary Search Implementation

## Problem 🎯
Search for element in sorted array in O(log n) time!

## Solution
\`\`\`javascript
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // Found!
    } else if (arr[mid] < target) {
      left = mid + 1; // Search right half
    } else {
      right = mid - 1; // Search left half
    }
  }

  return -1; // Not found
}

// Test
const arr = [1, 3, 5, 7, 9, 11, 13];
console.log(binarySearch(arr, 7)); // 3
console.log(binarySearch(arr, 6)); // -1
\`\`\`

## Recursive Version
\`\`\`javascript
function binarySearchRecursive(arr, target, left = 0, right = arr.length - 1) {
  if (left > right) return -1;

  const mid = Math.floor((left + right) / 2);

  if (arr[mid] === target) return mid;
  if (arr[mid] < target) {
    return binarySearchRecursive(arr, target, mid + 1, right);
  }
  return binarySearchRecursive(arr, target, left, mid - 1);
}
\`\`\`

## Challenges 💪
- Find first occurrence
- Find last occurrence
- Count occurrences
- Search in rotated sorted array`,
    type: 'labs',
    topic: 'DSA',
    status: 'approved',
    upvotes: 823,
    downvotes: 19,
    created_at: '2024-01-18',
    difficulty: 'beginner',
    readTime: '25 min',
    tags: ['binary-search', 'algorithms', 'searching']
  },

  // ========== QUIZZES (5) ==========
  {
    id: 'dsa-quiz-1',
    title: '🎯 Big O Notation Quiz',
    content: `Test your complexity analysis!

**Q1: What is the time complexity of accessing an array element?**
a) O(n)
b) O(1) ✓
c) O(log n)
d) O(n²)

**Q2: Binary search time complexity?**
a) O(n)
b) O(1)
c) O(log n) ✓
d) O(n log n)

**Q3: Bubble sort time complexity (worst case)?**
a) O(n)
b) O(n log n)
c) O(n²) ✓
d) O(log n)

**Q4: Which is faster?**
a) O(n²)
b) O(n log n) ✓
c) O(2ⁿ)
d) O(n!)

**Q5: Space complexity of recursive fibonacci?**
a) O(1)
b) O(n) ✓
c) O(log n)
d) O(n²)

**Score: 5/5 = Complexity Master! 🎓**`,
    type: 'quizzes',
    topic: 'DSA',
    status: 'approved',
    upvotes: 756,
    downvotes: 17,
    created_at: '2024-01-17',
    difficulty: 'beginner',
    readTime: '5 min',
    tags: ['quiz', 'big-o', 'complexity']
  },

  // ========== GAMES (5) ==========
  {
    id: 'dsa-game-1',
    title: '🎮 Algorithm Speed Race',
    content: `Compare algorithm performance!

**Round 1: Sorting 10,000 items**
- Bubble Sort: 2.5 seconds ❌
- Quick Sort: 0.05 seconds ✓
- Merge Sort: 0.06 seconds ✓

**Round 2: Search in 1 million items**
- Linear Search: 500ms ❌
- Binary Search: 0.02ms ✓

**Round 3: Find duplicates**
- Nested loops O(n²): 5 seconds ❌
- Hash Set O(n): 0.1 seconds ✓

**Winner: Efficient algorithms! 🏆**

**Lesson: Choose the right algorithm!**`,
    type: 'games',
    topic: 'DSA',
    status: 'approved',
    upvotes: 645,
    downvotes: 15,
    created_at: '2024-01-16',
    difficulty: 'beginner',
    readTime: '8 min',
    tags: ['game', 'performance', 'algorithms']
  },

  // ========== PRESENTATIONS (5) ==========
  {
    id: 'dsa-presentation-1',
    title: '📊 DSA Interview Prep Roadmap',
    content: `# DSA Interview Preparation

## Week 1-2: Fundamentals 📚
- Arrays & Strings
- Time/Space Complexity
- Basic sorting algorithms

## Week 3-4: Data Structures 🏗️
- Linked Lists
- Stacks & Queues
- Hash Tables

## Week 5-6: Trees & Graphs 🌳
- Binary Trees
- BST operations
- Graph traversal (BFS/DFS)

## Week 7-8: Advanced Topics 🚀
- Dynamic Programming
- Greedy Algorithms
- Backtracking

## Practice Platforms 💻
- LeetCode (Easy → Medium → Hard)
- HackerRank
- CodeSignal
- InterviewBit

## Interview Tips 💡
- Think out loud
- Start with brute force
- Optimize step by step
- Test with examples
- Handle edge cases`,
    type: 'presentations',
    topic: 'DSA',
    status: 'approved',
    upvotes: 1123,
    downvotes: 26,
    created_at: '2024-01-15',
    difficulty: 'intermediate',
    readTime: '12 min',
    tags: ['presentation', 'interview', 'roadmap']
  }
];
