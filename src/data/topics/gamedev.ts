// Game Development - Complete Resource Collection

export const gameDevResources = [
  {
    id: 'gamedev-note-1',
    title: '🎮 Game Development Fundamentals',
    content: `# Game Development Introduction

## What is Game Development? 🎯
Creating interactive entertainment experiences through code, art, and design!

## Game Development Roles 👥
- **Game Designer**: Gameplay mechanics
- **Programmer**: Code the game
- **Artist**: Visual assets
- **Sound Designer**: Audio effects
- **Level Designer**: Create levels

## Game Engines 🔧
- **Unity**: C#, cross-platform
- **Unreal Engine**: C++, AAA graphics
- **Godot**: GDScript, open-source
- **GameMaker**: Drag-and-drop, 2D focus

## Core Concepts 💡
- Game Loop
- Physics
- Collision Detection
- Input Handling
- State Management
- Rendering

## Game Loop 🔄
\`\`\`
while (gameRunning) {
  processInput();
  update();
  render();
}
\`\`\``,
    type: 'notes',
    topic: 'Game Dev',
    status: 'approved',
    upvotes: 934,
    downvotes: 22,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '15 min',
    tags: ['gamedev', 'unity', 'fundamentals']
  },

  {
    id: 'gamedev-lab-1',
    title: '🧪 Create 2D Platformer in Unity',
    content: `# Build Simple Platformer Game

## Player Movement Script
\`\`\`csharp
using UnityEngine;

public class PlayerController : MonoBehaviour
{
    public float moveSpeed = 5f;
    public float jumpForce = 10f;
    private Rigidbody2D rb;
    private bool isGrounded;

    void Start()
    {
        rb = GetComponent<Rigidbody2D>();
    }

    void Update()
    {
        // Movement
        float moveInput = Input.GetAxis("Horizontal");
        rb.velocity = new Vector2(moveInput * moveSpeed, rb.velocity.y);

        // Jump
        if (Input.GetButtonDown("Jump") && isGrounded)
        {
            rb.velocity = new Vector2(rb.velocity.x, jumpForce);
        }
    }

    void OnCollisionEnter2D(Collision2D collision)
    {
        if (collision.gameObject.CompareTag("Ground"))
        {
            isGrounded = true;
        }
    }

    void OnCollisionExit2D(Collision2D collision)
    {
        if (collision.gameObject.CompareTag("Ground"))
        {
            isGrounded = false;
        }
    }
}
\`\`\`

## Setup Steps 🎯
1. Create 2D project in Unity
2. Add player sprite
3. Add Rigidbody2D component
4. Add BoxCollider2D
5. Create ground platform
6. Attach script to player
7. Test and adjust values`,
    type: 'labs',
    topic: 'Game Dev',
    status: 'approved',
    upvotes: 867,
    downvotes: 20,
    created_at: '2024-01-19',
    difficulty: 'beginner',
    readTime: '30 min',
    tags: ['unity', 'csharp', 'platformer']
  },

  {
    id: 'gamedev-quiz-1',
    title: '🎯 Game Development Quiz',
    content: `Test your game dev knowledge!

**Q1: What is a game loop?**
a) Level design
b) Continuous cycle of input, update, render ✓
c) Audio loop
d) Animation

**Q2: What is Unity?**
a) Programming language
b) Game engine ✓
c) Graphics card
d) Console

**Q3: What is a sprite?**
a) 3D model
b) 2D image/texture ✓
c) Sound effect
d) Script

**Q4: What is collision detection?**
a) Bug finding
b) Detecting when objects touch ✓
c) Network issues
d) Error handling

**Q5: What language does Unity use?**
a) JavaScript
b) Python
c) C# ✓
d) Java

**Score: 5/5 = Game Dev Pro! 🎮**`,
    type: 'quizzes',
    topic: 'Game Dev',
    status: 'approved',
    upvotes: 712,
    downvotes: 17,
    created_at: '2024-01-18',
    difficulty: 'beginner',
    readTime: '5 min',
    tags: ['quiz', 'gamedev', 'concepts']
  }
];
