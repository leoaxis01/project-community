# Leoaxis Student Platform - Complete Setup Guide

This guide will walk you through setting up the Leoaxis Student Platform from scratch.

## Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- A Supabase account (free tier works)
- Git installed

## Step 1: Clone and Install

```bash
# Clone the repository
git clone https://github.com/yourusername/leoaxis-student-platform.git
cd leoaxis-student-platform

# Install dependencies
npm install
```

## Step 2: Set Up Supabase

### 2.1 Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign in or create an account
3. Click "New Project"
4. Fill in project details:
   - Name: `leoaxis-platform`
   - Database Password: (choose a strong password)
   - Region: (choose closest to you)
5. Wait for project to be created (~2 minutes)

### 2.2 Get Your API Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy the following:
   - **Project URL** (looks like: `https://xxxxx.supabase.co`)
   - **anon/public key** (starts with `eyJ...`)

### 2.3 Configure Environment Variables

```bash
# Copy the example env file
cp .env.example .env
```

Edit `.env` and add your credentials:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 3: Set Up Database

### 3.1 Run the Schema

1. In Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy the entire contents of `supabase/schema.sql`
4. Paste into the SQL editor
5. Click **Run** (bottom right)
6. Wait for success message

This creates all tables, policies, triggers, and functions.

### 3.2 Load Seed Data (Optional but Recommended)

1. In SQL Editor, create another **New Query**
2. Copy contents of `supabase/seed-data.sql`
3. **IMPORTANT**: Before running, you need to create an admin user first

#### Create Admin User:

1. Go to **Authentication** → **Users** in Supabase
2. Click **Add User** → **Create new user**
3. Fill in:
   - Email: `admin@leoaxis.com` (or your email)
   - Password: (choose a password)
   - Auto Confirm User: ✓ (check this)
4. Click **Create User**
5. Copy the **User UID** (looks like: `a1b2c3d4-...`)

#### Update Seed Data:

1. In `supabase/seed-data.sql`, find all instances of:
   ```sql
   '00000000-0000-0000-0000-000000000000'
   ```
2. Replace with your actual User UID
3. Run the query in SQL Editor

#### Set Admin Role:

Run this query in SQL Editor (replace with your User UID):

```sql
UPDATE public.user_roles 
SET role = 'admin' 
WHERE user_id = 'your-user-uid-here';
```

## Step 4: Start Development Server

```bash
npm run dev
```

The app will open at `http://localhost:5173`

## Step 5: Test the Application

### 5.1 Sign In

1. Go to `http://localhost:5173/login`
2. Sign in with the admin credentials you created
3. You should be redirected to the home page

### 5.2 Verify Admin Access

1. Click on **Dashboard** in the navigation
2. You should see the Admin Dashboard with pending submissions
3. Try approving/rejecting content

### 5.3 Browse Resources

1. Click **Topics** to see all topic categories
2. Click **Resources** to browse all approved resources
3. Try filtering by topic and type
4. Test the search functionality

## Step 6: Create Additional Users

### Student User:
1. Sign out from admin account
2. Click **Sign Up** on login page
3. Create a new account
4. This user will have "student" role by default

### Moderator User:
1. Create a student account first
2. Sign in as admin
3. In Supabase dashboard, go to **Table Editor** → **user_roles**
4. Find the new user's role entry
5. Change role from `student` to `moderator`

## Common Issues and Solutions

### Issue: "Missing Supabase environment variables"
**Solution**: Make sure `.env` file exists and contains valid credentials

### Issue: Database tables not found
**Solution**: Run the `schema.sql` file in Supabase SQL Editor

### Issue: Can't sign in
**Solution**: 
- Check if user exists in Supabase Authentication
- Verify email is confirmed
- Check browser console for errors

### Issue: Resources not showing
**Solution**: 
- Make sure seed data was loaded
- Check that resources have `status = 'approved'`
- Verify RLS policies are set up correctly

### Issue: Admin dashboard shows "Access Denied"
**Solution**: 
- Verify user role is set to 'admin' in user_roles table
- Check RLS policies in Supabase

## Development Tips

### Hot Reload
The dev server supports hot module replacement. Changes to code will reflect immediately.

### TypeScript Errors
Run type checking:
```bash
npm run build
```

### Database Changes
After modifying schema:
1. Update `schema.sql`
2. Update `src/lib/database.types.ts`
3. Re-run schema in Supabase

### Adding New Resources
As admin:
1. Go to Table Editor in Supabase
2. Select `resources` table
3. Click **Insert row**
4. Fill in required fields
5. Set `status` to `approved`

## Production Deployment

### Build for Production
```bash
npm run build
```

This creates optimized files in `dist/` folder.

### Deploy Options

#### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

#### Option 2: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod
```

#### Option 3: Docker
```bash
docker build -t leoaxis-platform .
docker run -p 3000:80 leoaxis-platform
```

### Environment Variables in Production
Make sure to set environment variables in your hosting platform:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

## Next Steps

1. **Customize Content**: Add your own resources, projects, and questions
2. **Branding**: Update colors, logo, and company information
3. **Features**: Add new features based on your requirements
4. **Testing**: Test all user flows thoroughly
5. **Documentation**: Update README with your specific setup

## Support

For issues or questions:
- Check existing GitHub issues
- Create a new issue with detailed description
- Contact: support@leoaxis.com

## Resources

- [Supabase Documentation](https://supabase.com/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
