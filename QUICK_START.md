# Quick Start Guide

Get the Leoaxis Student Platform running in 5 minutes!

## Prerequisites Check

```bash
# Check Node.js version (need 18+)
node --version

# Check npm
npm --version
```

## 1. Clone & Install (2 minutes)

```bash
git clone https://github.com/yourusername/leoaxis-student-platform.git
cd leoaxis-student-platform
npm install
```

## 2. Supabase Setup (2 minutes)

1. Go to [supabase.com](https://supabase.com) and create a project
2. Copy your project URL and anon key from Settings → API
3. Create `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:
```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

## 3. Database Setup (1 minute)

In Supabase dashboard:
1. Go to SQL Editor
2. Copy & paste contents of `supabase/schema.sql`
3. Click Run
4. (Optional) Run `supabase/seed-data.sql` for sample data

## 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 5. Create Admin User

1. Go to Authentication → Users in Supabase
2. Click "Add User"
3. Enter email and password
4. Check "Auto Confirm User"
5. Copy the User UID
6. Run in SQL Editor:

```sql
UPDATE public.user_roles 
SET role = 'admin' 
WHERE user_id = 'your-user-uid-here';
```

## Done! 🎉

You can now:
- ✅ Sign in at `/login`
- ✅ Browse resources at `/resources`
- ✅ Access admin dashboard at `/admin`
- ✅ Submit new content

## Common Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Lint code
npm run lint
```

## Need Help?

- 📖 [Full Setup Guide](SETUP.md)
- 🐛 [Report Issues](https://github.com/yourusername/leoaxis-student-platform/issues)
- 💬 [Ask Questions](https://github.com/yourusername/leoaxis-student-platform/discussions)

## Next Steps

1. Read [FEATURES.md](FEATURES.md) to understand all features
2. Check [CONTRIBUTING.md](CONTRIBUTING.md) to contribute
3. Review [ROADMAP.md](ROADMAP.md) for future plans
4. Customize the platform for your needs!
