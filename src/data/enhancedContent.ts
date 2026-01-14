// Enhanced Gen Z-friendly educational content
// Engaging, interactive, and comprehensive learning materials

export const enhancedResources = [
  // ============ NOTES (Theory) ============
  {
    id: 'note-aws-1',
    title: '☁️ Cloud Computing 101: Your Digital Superpower',
    content: `# What Even Is Cloud Computing? 🤔

Think of cloud computing like Netflix for computing power. Instead of buying DVDs (servers), you stream what you need, when you need it!

## The Big Idea 💡
- **Before Cloud**: Companies bought expensive servers, hired IT teams, worried about crashes
- **With Cloud**: Pay only for what you use, scale instantly, sleep peacefully 😴

## Types of Cloud Services 🎯

### 1. IaaS (Infrastructure as a Service)
Think: Renting a fully furnished apartment
- You get: Servers, storage, networking
- You manage: OS, apps, data
- Example: AWS EC2, Azure VMs

### 2. PaaS (Platform as a Service)  
Think: Hotel room with room service
- You get: Everything in IaaS + runtime, middleware
- You manage: Just your app and data
- Example: Heroku, Google App Engine

### 3. SaaS (Software as a Service)
Think: All-inclusive resort
- You get: Complete application
- You manage: Nothing! Just use it
- Example: Gmail, Spotify, Netflix

## Why Should You Care? 🚀
1. **Cost**: No upfront investment
2. **Speed**: Deploy in minutes, not months
3. **Scale**: Handle 10 or 10 million users
4. **Global**: Reach users worldwide
5. **Innovation**: Focus on your app, not infrastructure

## Real-World Impact 📊
- Startups can compete with giants
- Students can build without buying servers
- Companies save millions on IT costs

## Quick Quiz 🎯
Test yourself: Can you name which service type each is?
- Dropbox → ?
- AWS Lambda → ?
- Microsoft 365 → ?

(Answers: SaaS, PaaS, SaaS)`,
    type: 'notes',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 456,
    downvotes: 12,
    created_at: '2024-01-20',
    difficulty: 'beginner',
    readTime: '8 min',
    tags: ['cloud', 'basics', 'aws', 'beginner-friendly']
  },

  // ============ LABS (Practicals) ============
  {
    id: 'lab-aws-1',
    title: '🧪 Build Your First Cloud App in 30 Minutes',
    content: `# Let's Get Our Hands Dirty! 💪

## What We're Building
A simple website hosted on AWS that says "Hello, Cloud!" - but you'll learn SO much more!

## Prerequisites ✅
- AWS Free Tier account (it's FREE!)
- A browser (you have this!)
- 30 minutes of your time

## Step-by-Step Guide 🎯

### Step 1: Create an S3 Bucket (2 min)
\`\`\`
1. Go to AWS Console → S3
2. Click "Create bucket"
3. Name it: my-first-cloud-app-[your-name]
4. Region: Choose closest to you
5. Uncheck "Block all public access"
6. Click Create!
\`\`\`

### Step 2: Upload Your Website (3 min)
Create a file called \`index.html\`:
\`\`\`html
<!DOCTYPE html>
<html>
<head>
    <title>My Cloud App</title>
    <style>
        body {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            font-family: Arial;
            text-align: center;
            padding: 100px;
        }
        h1 { font-size: 3em; }
    </style>
</head>
<body>
    <h1>🚀 Hello from the Cloud!</h1>
    <p>I just deployed my first cloud application!</p>
</body>
</html>
\`\`\`

Upload it to your S3 bucket!

### Step 3: Enable Static Website Hosting (2 min)
\`\`\`
1. Go to bucket → Properties
2. Scroll to "Static website hosting"
3. Click Edit → Enable
4. Index document: index.html
5. Save changes
\`\`\`

### Step 4: Make It Public (3 min)
Add this bucket policy (Permissions → Bucket Policy):
\`\`\`json
{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::YOUR-BUCKET-NAME/*"
  }]
}
\`\`\`

### Step 5: 🎉 Visit Your Website!
Copy the website endpoint URL and open it!

## What You Just Learned 🎓
- S3 bucket creation
- Static website hosting
- Public access policies
- Cloud deployment basics

## Level Up Challenges 🚀
1. Add CSS animations
2. Add a contact form
3. Connect a custom domain
4. Add CloudFront CDN

## Troubleshooting 🔧
- **403 Error?** Check bucket policy
- **404 Error?** Check file name (index.html)
- **Can't access?** Verify public access settings`,
    type: 'labs',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 523,
    downvotes: 15,
    created_at: '2024-01-19',
    difficulty: 'beginner',
    readTime: '30 min',
    tags: ['hands-on', 'aws', 's3', 'practical']
  },

  // ============ QUIZZES ============
  {
    id: 'quiz-aws-1',
    title: '🎯 Cloud Computing Quiz: Test Your Knowledge!',
    content: `# Ready to Test What You Know? 🧠

## Quiz: Cloud Computing Fundamentals
**Time Limit**: 10 minutes | **Questions**: 10 | **Passing Score**: 70%

### Question 1: Multiple Choice
What does "elasticity" mean in cloud computing?
- A) The cloud is made of rubber
- B) Ability to scale resources up or down automatically
- C) Cloud services are flexible in pricing
- D) Data can stretch across regions

**Answer**: B ✅
**Explanation**: Elasticity means automatically scaling resources based on demand!

### Question 2: True or False
You need to buy physical servers to use cloud computing.
- True
- False

**Answer**: False ✅
**Explanation**: That's the whole point of cloud! No hardware needed.

### Question 3: Fill in the Blank
The three main cloud service models are IaaS, PaaS, and _____.

**Answer**: SaaS ✅

### Question 4: Scenario-Based
Your startup app suddenly goes viral! You have 1000x more users. What's the cloud advantage?
- A) You panic and buy servers
- B) Auto-scaling handles it automatically
- C) Your app crashes
- D) You call AWS support

**Answer**: B ✅
**Explanation**: Cloud auto-scaling is your superhero! 🦸‍♂️

### Question 5: Match the Service
Match the AWS service to its purpose:
1. EC2 → Virtual Servers
2. S3 → Object Storage
3. RDS → Managed Databases
4. Lambda → Serverless Functions

### Question 6: Real-World Application
Which company famously uses AWS to stream to millions?
- A) Netflix
- B) Your local library
- C) A lemonade stand
- D) None

**Answer**: A ✅
**Fun Fact**: Netflix streams 250+ million hours daily on AWS!

### Question 7: Cost Optimization
What's the cheapest way to run a server 24/7 for 3 years?
- A) On-Demand instances
- B) Spot instances
- C) Reserved instances
- D) Dedicated hosts

**Answer**: C ✅
**Savings**: Up to 75% compared to on-demand!

### Question 8: Security
Who is responsible for securing the OS on an EC2 instance?
- A) AWS
- B) You (the customer)
- C) Nobody
- D) The internet police

**Answer**: B ✅
**Remember**: Shared Responsibility Model!

### Question 9: Innovation
What can you build with cloud computing? (Select all)
- ✅ Mobile apps
- ✅ AI/ML models
- ✅ IoT solutions
- ✅ Gaming platforms
- ✅ All of the above!

### Question 10: Future Thinking
What's the next big thing in cloud?
- A) Edge computing
- B) Quantum computing
- C) Serverless everything
- D) All of the above

**Answer**: D ✅
**The future is exciting!** 🚀

## Your Score: __/10
- 9-10: Cloud Master! ☁️👑
- 7-8: Cloud Ninja! 🥷
- 5-6: Getting There! 📚
- 0-4: Review the notes! 💪

## What's Next?
- Score < 7? Review the theory notes
- Score ≥ 7? Try the hands-on lab!
- Feeling confident? Build a project!`,
    type: 'quizzes',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 678,
    downvotes: 23,
    created_at: '2024-01-18',
    difficulty: 'beginner',
    readTime: '10 min',
    tags: ['quiz', 'interactive', 'assessment']
  },

  // ============ GAMES ============
  {
    id: 'game-aws-1',
    title: '🎮 Cloud Architect Simulator: Build Your Empire!',
    content: `# Welcome to Cloud Architect Simulator! 🏗️

## Game Overview
You're the CTO of a hot new startup. Make the right cloud decisions to grow from 100 to 1 million users!

## How to Play 🎯

### Level 1: The Beginning (100 users)
**Scenario**: You just launched your app!
**Budget**: $100/month
**Challenge**: Choose your infrastructure

**Options**:
1. 🖥️ Buy a physical server ($5000 upfront)
2. ☁️ Use AWS Free Tier (Free for 12 months!)
3. 💻 Run on your laptop (Free but risky!)

**Best Choice**: Option 2! ✅
**Why**: No upfront cost, scalable, reliable
**Points Earned**: +100 🌟

### Level 2: Going Viral! (10,000 users)
**Scenario**: Your app is trending on Twitter!
**Budget**: $500/month
**Challenge**: Handle the traffic spike

**Options**:
1. 📈 Enable Auto Scaling
2. 🤞 Hope your single server holds up
3. 🚫 Take the app offline temporarily

**Best Choice**: Option 1! ✅
**Why**: Auto-scaling handles spikes automatically
**Points Earned**: +250 🌟

### Level 3: Global Expansion (100,000 users)
**Scenario**: Users from 50 countries!
**Budget**: $2000/month
**Challenge**: Reduce latency worldwide

**Options**:
1. 🌍 Deploy to multiple AWS regions
2. 🐌 Keep everything in one region
3. 🚀 Use CloudFront CDN

**Best Choice**: Option 3! ✅
**Why**: CDN caches content globally, cheaper than multi-region
**Points Earned**: +500 🌟

### Level 4: The Big Time (1,000,000 users)
**Scenario**: You're the next unicorn! 🦄
**Budget**: $10,000/month
**Challenge**: Optimize costs while maintaining performance

**Options**:
1. 💰 Use Reserved Instances for steady workloads
2. 💸 Stick with On-Demand (expensive!)
3. 🎲 Use Spot Instances for everything (risky!)

**Best Choice**: Option 1! ✅
**Why**: Save up to 75% on predictable workloads
**Points Earned**: +1000 🌟

## Final Boss: The Outage! 😱
**Scenario**: Your database crashes at 3 AM!
**Challenge**: Minimize downtime

**Options**:
1. 😴 Sleep and fix it tomorrow
2. 🔄 Restore from automated backup
3. 😭 Panic and call everyone

**Best Choice**: Option 2! ✅
**Why**: Automated backups save the day!
**Points Earned**: +2000 🌟

## Your Final Score: ____/4000
- 3500+: Cloud Architect Legend! 👑
- 2500-3499: Senior Cloud Engineer! 🚀
- 1500-2499: Cloud Developer! ☁️
- 0-1499: Keep Learning! 📚

## What You Learned 🎓
- Cost optimization strategies
- Scaling techniques
- Global deployment
- Disaster recovery
- Real-world decision making

## Play Again?
Try different choices and see what happens!

## Real-World Application
These scenarios are based on actual startup journeys. Companies like Airbnb, Uber, and Netflix faced similar challenges!`,
    type: 'games',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 892,
    downvotes: 28,
    created_at: '2024-01-17',
    difficulty: 'intermediate',
    readTime: '15 min',
    tags: ['game', 'interactive', 'fun', 'decision-making']
  },

  // ============ PRESENTATIONS ============
  {
    id: 'pres-aws-1',
    title: '📊 AWS Services Explained: The Visual Guide',
    content: `# AWS Services: Your Visual Cheat Sheet 🎨

## Slide 1: The AWS Universe 🌌
\`\`\`
        ☁️ AWS Cloud
    ┌─────────────────────┐
    │   200+ Services     │
    │   Don't Panic! 😅   │
    └─────────────────────┘
\`\`\`
**Key Point**: You only need to know ~10 services to start!

## Slide 2: The Essential 10 Services 🎯

### Compute 💻
**EC2**: Virtual Servers
\`\`\`
🖥️ → ☁️ → 🌐
Your code runs here!
\`\`\`

**Lambda**: Serverless Functions
\`\`\`
Code → Trigger → Execute → Done!
No servers to manage! 🎉
\`\`\`

### Storage 📦
**S3**: Object Storage
\`\`\`
📁 Unlimited storage
💰 Pay per GB
🌍 99.999999999% durability
\`\`\`

**EBS**: Block Storage
\`\`\`
💾 Like a hard drive for EC2
⚡ Fast and persistent
\`\`\`

### Database 🗄️
**RDS**: Managed Databases
\`\`\`
Supports: MySQL, PostgreSQL, etc.
✅ Automated backups
✅ Auto-scaling
✅ Multi-AZ for HA
\`\`\`

**DynamoDB**: NoSQL Database
\`\`\`
⚡ Millisecond latency
📈 Scales to trillions of requests
💪 Serverless
\`\`\`

### Networking 🌐
**VPC**: Virtual Private Cloud
\`\`\`
Your private network in AWS
🔒 Secure and isolated
🌉 Connect to on-premises
\`\`\`

**CloudFront**: CDN
\`\`\`
🌍 Global content delivery
⚡ Lightning fast
📺 Perfect for videos/images
\`\`\`

### Security 🔐
**IAM**: Identity & Access Management
\`\`\`
👤 Users and permissions
🔑 Access keys
🛡️ Security policies
\`\`\`

**CloudWatch**: Monitoring
\`\`\`
📊 Metrics and logs
🚨 Alarms and alerts
📈 Performance insights
\`\`\`

## Slide 3: How They Work Together 🔗
\`\`\`
User Request
    ↓
CloudFront (CDN)
    ↓
Load Balancer
    ↓
EC2 / Lambda
    ↓
RDS / DynamoDB
    ↓
S3 (for files)
\`\`\`

## Slide 4: Real-World Architecture 🏗️
**Example: A Social Media App**
\`\`\`
Frontend (S3 + CloudFront)
    ↓
API (Lambda + API Gateway)
    ↓
Database (DynamoDB)
    ↓
Images (S3)
    ↓
Notifications (SNS)
\`\`\`

## Slide 5: Cost Breakdown 💰
**Monthly costs for 10,000 users**:
- EC2: $50-100
- RDS: $30-50
- S3: $5-10
- CloudFront: $10-20
- **Total**: ~$100-200/month

**Pro Tip**: Use Free Tier for learning! 🎓

## Slide 6: Common Patterns 🎨

### Pattern 1: Static Website
\`\`\`
S3 + CloudFront = $1-5/month
Perfect for portfolios!
\`\`\`

### Pattern 2: API Backend
\`\`\`
Lambda + API Gateway + DynamoDB
Serverless = Pay per request!
\`\`\`

### Pattern 3: Full Stack App
\`\`\`
EC2 + RDS + S3 + CloudFront
Traditional but powerful!
\`\`\`

## Slide 7: Quick Decision Tree 🌳
**Need to run code?**
- Constantly? → EC2
- Occasionally? → Lambda

**Need storage?**
- Files/Images? → S3
- Database? → RDS/DynamoDB

**Need fast delivery?**
- Yes! → CloudFront
- Local only? → Direct from S3

## Slide 8: Pro Tips 💡
1. **Start small**: Use Free Tier
2. **Monitor costs**: Set billing alerts
3. **Use tags**: Organize resources
4. **Automate**: Use CloudFormation
5. **Secure**: Enable MFA, use IAM roles

## Slide 9: Common Mistakes to Avoid ⚠️
❌ Leaving resources running
❌ Not using IAM roles
❌ Ignoring security groups
❌ No backups
❌ Not monitoring costs

✅ Use auto-shutdown
✅ Principle of least privilege
✅ Restrict access properly
✅ Automated backups
✅ Set billing alarms

## Slide 10: Your Learning Path 🛤️
**Week 1**: EC2 + S3
**Week 2**: RDS + VPC
**Week 3**: Lambda + API Gateway
**Week 4**: Build a project!

## Resources 📚
- AWS Free Tier: 12 months free!
- AWS Documentation: Comprehensive
- AWS Training: Free courses
- This platform: More tutorials!

**Remember**: Everyone starts somewhere. You got this! 💪`,
    type: 'presentations',
    topic: 'Cloud/AWS',
    status: 'approved',
    upvotes: 734,
    downvotes: 19,
    created_at: '2024-01-16',
    difficulty: 'beginner',
    readTime: '12 min',
    tags: ['visual', 'slides', 'overview', 'beginner-friendly']
  },

  // ============ PROGRAMMING - React Project ============
  {
    id: 'project-react-1',
    title: '🚀 Final Year Project: Build a Full-Stack Social Media App',
    content: `# Project: "ConnectU" - Your Own Social Network! 📱

## Project Overview
Build a complete social media platform with React, Node.js, and MongoDB. Perfect for final year!

## What You'll Build 🎯
- User authentication & profiles
- Post creation with images
- Like, comment, share features
- Real-time notifications
- Friend system
- News feed algorithm
- Dark mode
- Mobile responsive

## Tech Stack 💻
**Frontend**: React + TypeScript + Tailwind CSS
**Backend**: Node.js + Express
**Database**: MongoDB
**Auth**: JWT
**Storage**: AWS S3 (for images)
**Deployment**: Vercel + Heroku

## Project Timeline ⏱️
**Total Time**: 8-10 weeks
- Week 1-2: Setup & Authentication
- Week 3-4: Core Features (Posts, Likes)
- Week 5-6: Advanced Features (Comments, Shares)
- Week 7: Real-time Features
- Week 8: Polish & Deploy

## Detailed Implementation 📝

### Phase 1: Project Setup (Week 1)

#### Frontend Setup
\`\`\`bash
npx create-react-app connectu --template typescript
cd connectu
npm install react-router-dom axios tailwindcss
npm install @tanstack/react-query zustand
\`\`\`

#### Backend Setup
\`\`\`bash
mkdir connectu-backend && cd connectu-backend
npm init -y
npm install express mongoose jsonwebtoken bcrypt
npm install cors dotenv multer
npm install -D typescript @types/node nodemon
\`\`\`

#### Folder Structure
\`\`\`
connectu/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── types/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   └── utils/
\`\`\`

### Phase 2: Authentication System (Week 1-2)

#### User Model (MongoDB Schema)
\`\`\`typescript
// backend/src/models/User.ts
interface IUser {
  username: string;
  email: string;
  password: string;
  profilePicture?: string;
  bio?: string;
  followers: string[];
  following: string[];
  createdAt: Date;
}
\`\`\`

#### Registration API
\`\`\`typescript
// POST /api/auth/register
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepass123"
}
\`\`\`

#### Login Flow
\`\`\`
User enters credentials
    ↓
Backend validates
    ↓
Generate JWT token
    ↓
Store in localStorage
    ↓
Redirect to feed
\`\`\`

### Phase 3: Core Features (Week 3-4)

#### Post Creation
\`\`\`typescript
// Post Model
interface IPost {
  author: ObjectId;
  content: string;
  images: string[];
  likes: ObjectId[];
  comments: IComment[];
  shares: number;
  createdAt: Date;
}
\`\`\`

#### News Feed Algorithm
\`\`\`typescript
// Simple algorithm for beginners
function generateFeed(userId) {
  // 1. Get posts from people you follow
  const followingPosts = getFollowingPosts(userId);
  
  // 2. Sort by engagement (likes + comments)
  const sorted = sortByEngagement(followingPosts);
  
  // 3. Mix in some trending posts
  const trending = getTrendingPosts();
  
  // 4. Combine and return
  return mixPosts(sorted, trending);
}
\`\`\`

### Phase 4: Real-time Features (Week 7)

#### WebSocket Setup
\`\`\`typescript
// Using Socket.io
import { io } from 'socket.io-client';

const socket = io('http://localhost:5000');

// Listen for new notifications
socket.on('notification', (data) => {
  showNotification(data);
});
\`\`\`

## Key Features Explained 🔑

### 1. Like System
\`\`\`typescript
// Optimistic UI update
const handleLike = async (postId) => {
  // Update UI immediately
  setLiked(true);
  setLikeCount(prev => prev + 1);
  
  try {
    // Send to backend
    await api.post(\`/posts/\${postId}/like\`);
  } catch (error) {
    // Revert if failed
    setLiked(false);
    setLikeCount(prev => prev - 1);
  }
};
\`\`\`

### 2. Image Upload
\`\`\`typescript
// Upload to AWS S3
const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  
  const response = await api.post('/upload', formData);
  return response.data.url;
};
\`\`\`

### 3. Infinite Scroll
\`\`\`typescript
// Load more posts as user scrolls
const { data, fetchNextPage } = useInfiniteQuery({
  queryKey: ['posts'],
  queryFn: ({ pageParam = 0 }) => 
    fetchPosts(pageParam),
  getNextPageParam: (lastPage) => 
    lastPage.nextCursor,
});
\`\`\`

## Advanced Features (Bonus) 🌟

### 1. Story Feature (like Instagram)
- 24-hour expiry
- View count
- Swipe navigation

### 2. Video Posts
- Upload to S3
- Thumbnail generation
- Adaptive streaming

### 3. Chat System
- One-on-one messaging
- Group chats
- Read receipts
- Typing indicators

## Testing Strategy 🧪
\`\`\`typescript
// Unit tests
test('User can like a post', async () => {
  const post = await createPost();
  await likePost(post.id);
  expect(post.likes).toHaveLength(1);
});

// Integration tests
test('News feed shows followed users posts', async () => {
  const user = await createUser();
  const friend = await createUser();
  await followUser(user.id, friend.id);
  const feed = await getFeed(user.id);
  expect(feed).toContain(friend.posts);
});
\`\`\`

## Deployment Guide 🚀

### Frontend (Vercel)
\`\`\`bash
npm run build
vercel --prod
\`\`\`

### Backend (Heroku)
\`\`\`bash
git push heroku main
heroku config:set MONGODB_URI=your_uri
\`\`\`

## Project Documentation 📄

### README.md Structure
\`\`\`markdown
# ConnectU - Social Media Platform

## Features
- User authentication
- Post creation
- Real-time notifications
- ...

## Tech Stack
- React + TypeScript
- Node.js + Express
- MongoDB
- ...

## Setup Instructions
1. Clone repo
2. Install dependencies
3. Configure .env
4. Run dev server

## API Documentation
[Link to API docs]

## Screenshots
[Add screenshots]

## Future Enhancements
- Video calls
- Stories
- Marketplace
\`\`\`

## Presentation Tips 🎤

### For Your Project Defense
1. **Demo First**: Show it working!
2. **Explain Architecture**: Draw diagrams
3. **Discuss Challenges**: What was hard?
4. **Show Code**: Highlight key features
5. **Future Plans**: What's next?

### Key Points to Mention
- Scalability considerations
- Security measures (JWT, bcrypt)
- Performance optimizations
- User experience decisions
- Testing approach

## Grading Rubric (Typical) 📊
- **Functionality** (40%): Does it work?
- **Code Quality** (20%): Clean, organized?
- **Innovation** (15%): Unique features?
- **Documentation** (15%): Well documented?
- **Presentation** (10%): Clear explanation?

## Common Pitfalls to Avoid ⚠️
❌ No error handling
❌ Storing passwords in plain text
❌ No input validation
❌ Ignoring mobile responsiveness
❌ No loading states

✅ Try-catch everywhere
✅ Use bcrypt for passwords
✅ Validate all inputs
✅ Mobile-first design
✅ Loading spinners

## Resources & References 📚
- React Docs: reactjs.org
- Node.js Best Practices
- MongoDB University (free courses)
- This platform: More tutorials!

## Success Stories 🌟
Students who built similar projects got:
- Internships at top companies
- Full-time offers
- Startup ideas
- Portfolio standouts

**Your turn to shine!** 💪

## Need Help?
- Join our Discord community
- Ask in the forum
- Book 1-on-1 mentorship
- Check FAQ section

**Remember**: This project can be your ticket to your dream job! Make it count! 🚀`,
    type: 'labs',
    topic: 'Programming',
    status: 'approved',
    upvotes: 1234,
    downvotes: 45,
    created_at: '2024-01-15',
    difficulty: 'advanced',
    readTime: '45 min',
    tags: ['final-year', 'full-stack', 'react', 'project', 'detailed']
  }
]

export default enhancedResources
