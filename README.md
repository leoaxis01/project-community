<<<<<<< HEAD
# Leoaxis Student Platform

> 🚀 **[Quick Start Guide](QUICK_START.md)** - Get running in 5 minutes!

A community-driven open-source platform where students can contribute, manage, and access tech education resources with admin approval workflows.

## Documentation

- 📖 [Complete Setup Guide](SETUP.md) - Detailed installation instructions
- ✨ [Features Documentation](FEATURES.md) - Comprehensive feature overview
- 🗺️ [Development Roadmap](ROADMAP.md) - Future plans and milestones
- 🤝 [Contributing Guide](CONTRIBUTING.md) - How to contribute
- 📋 [Project Structure](#project-structure) - Code organization

## Features

- **Resource Library**: Notes, labs, presentations, quizzes, and games across various tech topics
- **Practice Section**: Coding challenges with DSA problems and timed practice modes
- **Projects Showcase**: Project ideas, tutorials, and GitHub integration
- **Interview Prep**: Common questions, mock interviews, and experience sharing
- **Job Board**: Curated job/internship postings
- **Admin Dashboard**: Content moderation and approval workflows
- **User Roles**: Guest, Student, Moderator, and Admin with role-based access control

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui components
- **Backend**: Supabase (Auth, Database, Storage)
- **State Management**: TanStack Query
- **Routing**: React Router v6

## Getting Started

### Quick Start

For detailed setup instructions, see [SETUP.md](SETUP.md)

### Prerequisites

- Node.js 18+ and npm/yarn
- Supabase account (free tier works)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/leoaxis-student-platform.git
cd leoaxis-student-platform
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Set up Supabase database:
- Go to your Supabase project dashboard
- Navigate to SQL Editor
- Run the SQL script from `supabase/schema.sql`
- (Optional) Run `supabase/seed-data.sql` for sample content

5. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Sample Content

The platform includes seed data with:
- 20+ educational resources across 8 topics
- 5 practice problems (DSA challenges)
- 5 project ideas with tech stacks
- 5 interview questions from top companies
- 5 job postings (internships and full-time)

Topics covered:
- ☁️ Cloud/AWS
- 🤖 AI & ML
- ⚙️ DevOps
- 💻 Programming
- 🗄️ Database
- 🔒 Security
- 🌐 Networking
- 📊 SDLC

## Project Structure

```
leoaxis-student-platform/
├── 📁 src/
│   ├── 📁 components/
│   │   ├── 📁 ui/              # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── input.tsx
│   │   │   ├── label.tsx
│   │   │   ├── badge.tsx
│   │   │   └── tabs.tsx
│   │   └── Layout.tsx          # Main layout wrapper
│   ├── 📁 contexts/
│   │   └── AuthContext.tsx     # Authentication context
│   ├── 📁 data/
│   │   └── topics.ts           # Topic & category definitions
│   ├── 📁 lib/
│   │   ├── supabase.ts         # Supabase client
│   │   ├── utils.ts            # Helper functions
│   │   └── database.types.ts   # TypeScript types
│   ├── 📁 pages/               # Page components
│   │   ├── Home.tsx
│   │   ├── TopicsPage.tsx
│   │   ├── Resources.tsx
│   │   ├── Practice.tsx
│   │   ├── Projects.tsx
│   │   ├── Interview.tsx
│   │   ├── Jobs.tsx
│   │   ├── Dashboard.tsx
│   │   ├── AdminDashboard.tsx
│   │   └── Login.tsx
│   ├── App.tsx                 # Main app component
│   ├── main.tsx                # Entry point
│   └── index.css               # Global styles
├── 📁 supabase/
│   ├── schema.sql              # Database schema
│   └── seed-data.sql           # Sample content
├── 📁 public/                  # Static assets
├── 📁 .github/
│   └── ISSUE_TEMPLATE/         # Issue templates
├── 📄 README.md                # Main documentation
├── 📄 QUICK_START.md           # 5-minute setup
├── 📄 SETUP.md                 # Detailed setup
├── 📄 FEATURES.md              # Feature docs
├── 📄 ROADMAP.md               # Development roadmap
├── 📄 CONTRIBUTING.md          # Contribution guide
├── 📄 PROJECT_SUMMARY.md       # Project overview
├── 📄 LICENSE                  # MIT License
├── 📄 package.json             # Dependencies
├── 📄 tsconfig.json            # TypeScript config
├── 📄 vite.config.ts           # Vite config
├── 📄 tailwind.config.js       # Tailwind config
├── 📄 Dockerfile               # Docker setup
└── 📄 .env.example             # Environment template
```

## User Roles

1. **Guest**: Browse public resources
2. **Student**: Submit content, track submissions, access all approved resources
3. **Moderator**: Review submissions, suggest edits, escalate to admin
4. **Admin**: Approve/reject content, manage users, full platform control

## Approval Workflow

1. Student submits content → status: "pending"
2. Moderator/Admin reviews → approve, reject, or request_revision
3. If approved → status: "published", visible to all
4. If rejected → student notified with reason
5. If revision requested → student edits and resubmits

## Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

- 📧 Email: support@leoaxis.com
- 🐛 [Report Issues](https://github.com/yourusername/leoaxis-student-platform/issues)
- 💬 [Discussions](https://github.com/yourusername/leoaxis-student-platform/discussions)
- 📖 [Documentation](FEATURES.md)

## Acknowledgments

- Built with [React](https://react.dev/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Backend powered by [Supabase](https://supabase.com/)
- Icons from [Lucide](https://lucide.dev/)
=======
# learning-community
>>>>>>> 18b64b7e4c54badbb043714e656a3eedbf03e553
