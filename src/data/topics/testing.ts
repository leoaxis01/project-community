// QA & Testing - Complete Resource Collection

export const testingResources = [
  {
    id: 'testing-note-1',
    title: '🧪 Software Testing Fundamentals',
    content: `# Software Testing Introduction

## What is Testing? 🎯
Process of evaluating software to find bugs and ensure quality!

## Types of Testing 📋

### By Level
- **Unit Testing**: Test individual functions
- **Integration Testing**: Test component interactions
- **System Testing**: Test complete system
- **Acceptance Testing**: Validate requirements

### By Technique
- **Black Box**: Test without knowing internals
- **White Box**: Test with code knowledge
- **Gray Box**: Combination of both

### By Type
- **Functional**: Does it work as expected?
- **Non-Functional**: Performance, security, usability
- **Regression**: Did new changes break anything?

## Testing Pyramid 🔺
\`\`\`
        /\\
       /E2E\\
      /------\\
     /Integration\\
    /--------------\\
   /   Unit Tests   \\
  /------------------\\
\`\`\`

## Best Practices ✅
- Write tests first (TDD)
- Test edge cases
- Keep tests independent
- Use meaningful names
- Automate everything`,
    type: 'notes',
    topic: 'QA & Testing',
    status: 'approved',
    upvotes: 734,
    downvotes: 18,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '15 min',
    tags: ['testing', 'qa', 'fundamentals']
  },

  {
    id: 'testing-lab-1',
    title: '🧪 Unit Testing with Jest',
    content: `# Jest Unit Testing Guide

## Setup 🚀
\`\`\`bash
npm install --save-dev jest
\`\`\`

## Simple Function Test
\`\`\`javascript
// math.js
function add(a, b) {
  return a + b;
}

function multiply(a, b) {
  return a * b;
}

module.exports = { add, multiply };
\`\`\`

\`\`\`javascript
// math.test.js
const { add, multiply } = require('./math');

describe('Math functions', () => {
  test('adds 1 + 2 to equal 3', () => {
    expect(add(1, 2)).toBe(3);
  });

  test('multiplies 2 * 3 to equal 6', () => {
    expect(multiply(2, 3)).toBe(6);
  });

  test('handles negative numbers', () => {
    expect(add(-1, -2)).toBe(-3);
  });
});
\`\`\`

## Testing Async Code
\`\`\`javascript
// api.js
async function fetchUser(id) {
  const response = await fetch(\`/api/users/\${id}\`);
  return response.json();
}

// api.test.js
test('fetches user data', async () => {
  const user = await fetchUser(1);
  expect(user).toHaveProperty('name');
  expect(user).toHaveProperty('email');
});
\`\`\`

## Mocking 🎭
\`\`\`javascript
// Mock fetch
global.fetch = jest.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ name: 'John', email: 'john@example.com' })
  })
);

test('calls fetch with correct URL', async () => {
  await fetchUser(1);
  expect(fetch).toHaveBeenCalledWith('/api/users/1');
});
\`\`\`

## Coverage Report 📊
\`\`\`bash
jest --coverage
\`\`\``,
    type: 'labs',
    topic: 'QA & Testing',
    status: 'approved',
    upvotes: 856,
    downvotes: 20,
    created_at: '2024-01-19',
    difficulty: 'intermediate',
    readTime: '30 min',
    tags: ['jest', 'unit-testing', 'javascript']
  },

  {
    id: 'testing-quiz-1',
    title: '🎯 Testing Concepts Quiz',
    content: `Test your testing knowledge!

**Q1: What is TDD?**
a) Test During Development
b) Test-Driven Development ✓
c) Technical Design Document
d) Test Data Definition

**Q2: Which test should be most numerous?**
a) E2E tests
b) Integration tests
c) Unit tests ✓
d) Manual tests

**Q3: What is a mock?**
a) Real implementation
b) Fake object that simulates behavior ✓
c) Test data
d) Error handler

**Q4: What is code coverage?**
a) Number of tests
b) Percentage of code tested ✓
c) Test execution time
d) Bug count

**Q5: What is regression testing?**
a) Testing old features after changes ✓
b) Testing performance
c) Testing security
d) Testing UI

**Score: 5/5 = Testing Expert! 🎓**`,
    type: 'quizzes',
    topic: 'QA & Testing',
    status: 'approved',
    upvotes: 623,
    downvotes: 14,
    created_at: '2024-01-18',
    difficulty: 'beginner',
    readTime: '5 min',
    tags: ['quiz', 'testing', 'concepts']
  }
];
