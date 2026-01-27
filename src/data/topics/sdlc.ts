// SDLC (Software Development Life Cycle) - Complete Resource Collection

export const sdlcResources = [
  {
    id: 'sdlc-note-1',
    title: '🔄 SDLC Fundamentals',
    content: `# Software Development Life Cycle

## What is SDLC? 🎯
Structured process for planning, creating, testing, and deploying software!

## SDLC Phases 📋
1. **Planning**: Define scope, resources
2. **Analysis**: Gather requirements
3. **Design**: Architecture, UI/UX
4. **Implementation**: Write code
5. **Testing**: Find bugs
6. **Deployment**: Release to production
7. **Maintenance**: Updates, fixes

## SDLC Models 🔄
- **Waterfall**: Sequential phases
- **Agile**: Iterative development
- **Scrum**: Sprints, daily standups
- **Kanban**: Visual workflow
- **DevOps**: Continuous delivery

## Why SDLC? 💡
- Reduces risks
- Improves quality
- Better planning
- Clear milestones`,
    type: 'notes',
    topic: 'SDLC',
    status: 'approved',
    upvotes: 789,
    downvotes: 18,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['sdlc', 'agile', 'process']
  },

  {
    id: 'sdlc-note-2',
    title: '🏃 Agile & Scrum',
    content: `# Agile Development

## Agile Principles 🎯
- Deliver working software frequently
- Welcome changing requirements
- Daily collaboration
- Self-organizing teams

## Scrum Framework 📊

### Roles
- **Product Owner**: Manages backlog
- **Scrum Master**: Facilitates process
- **Dev Team**: Builds product

### Ceremonies
- **Sprint Planning**: Plan sprint work
- **Daily Standup**: 15-min sync
- **Sprint Review**: Demo work
- **Retrospective**: Improve process

### Artifacts
- **Product Backlog**: All features
- **Sprint Backlog**: Sprint work
- **Increment**: Working software

## Sprint Cycle 🔄
\`\`\`
2-week Sprint:
Day 1: Planning
Day 2-9: Development + Daily Standups
Day 10: Review + Retrospective
\`\`\`

## User Story Format 📝
\`\`\`
As a [user]
I want [feature]
So that [benefit]
\`\`\``,
    type: 'notes',
    topic: 'SDLC',
    status: 'approved',
    upvotes: 912,
    downvotes: 21,
    created_at: '2024-01-19',
    difficulty: 'beginner',
    readTime: '18 min',
    tags: ['agile', 'scrum', 'methodology']
  },

  {
    id: 'sdlc-lab-1',
    title: '🧪 Create Sprint Board',
    content: `# Build Kanban Board

## Board Columns 📋
1. **Backlog**: All tasks
2. **To Do**: Sprint tasks
3. **In Progress**: Active work
4. **Review**: Code review
5. **Testing**: QA testing
6. **Done**: Completed

## User Story Example
\`\`\`
Title: User Login
As a user
I want to log in with email/password
So that I can access my account

Acceptance Criteria:
- Email validation
- Password min 8 characters
- Error messages shown
- Redirect to dashboard on success

Story Points: 5
Priority: High
\`\`\`

## Task Breakdown
- Design login UI (2 pts)
- Implement authentication (3 pts)
- Add validation (2 pts)
- Write tests (2 pts)
- Code review (1 pt)

## Tools 🛠️
- Jira
- Trello
- Asana
- GitHub Projects`,
    type: 'labs',
    topic: 'SDLC',
    status: 'approved',
    upvotes: 734,
    downvotes: 17,
    created_at: '2024-01-18',
    difficulty: 'beginner',
    readTime: '20 min',
    tags: ['kanban', 'scrum', 'project-management']
  },

  {
    id: 'sdlc-quiz-1',
    title: '🎯 SDLC & Agile Quiz',
    content: `Test your SDLC knowledge!

**Q1: What is Agile?**
a) Programming language
b) Iterative development methodology ✓
c) Testing tool
d) Database

**Q2: What is a sprint?**
a) Fast coding
b) Time-boxed iteration (1-4 weeks) ✓
c) Bug fix
d) Deployment

**Q3: What is a user story?**
a) Bug report
b) Feature description from user perspective ✓
c) Code documentation
d) Test case

**Q4: What is daily standup?**
a) Exercise
b) 15-min team sync meeting ✓
c) Code review
d) Testing session

**Q5: What is retrospective?**
a) Old code review
b) Meeting to improve process ✓
c) Bug analysis
d) Performance review

**Score: 5/5 = Agile Master! 🏃**`,
    type: 'quizzes',
    topic: 'SDLC',
    status: 'approved',
    upvotes: 678,
    downvotes: 16,
    created_at: '2024-01-17',
    difficulty: 'beginner',
    readTime: '5 min',
    tags: ['quiz', 'sdlc', 'agile']
  }
];
