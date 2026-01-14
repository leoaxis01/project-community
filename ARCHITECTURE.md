# Leoaxis Student Platform - Architecture Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    React Application                      │  │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐         │  │
│  │  │   Pages    │  │ Components │  │  Contexts  │         │  │
│  │  │  (Routes)  │  │    (UI)    │  │   (Auth)   │         │  │
│  │  └────────────┘  └────────────┘  └────────────┘         │  │
│  │         │                │                │               │  │
│  │         └────────────────┴────────────────┘               │  │
│  │                         │                                  │  │
│  │                  ┌──────▼──────┐                          │  │
│  │                  │ TanStack    │                          │  │
│  │                  │   Query     │                          │  │
│  │                  └──────┬──────┘                          │  │
│  └─────────────────────────┼─────────────────────────────────┘  │
└─────────────────────────────┼─────────────────────────────────────┘
                              │
                    ┌─────────▼─────────┐
                    │  Supabase Client  │
                    └─────────┬─────────┘
                              │
┌─────────────────────────────┼─────────────────────────────────────┐
│                       SUPABASE LAYER                              │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐        │
│  │               │  │               │  │               │        │
│  │ Authentication│  │   Database    │  │    Storage    │        │
│  │   (Auth)      │  │ (PostgreSQL)  │  │   (Files)     │        │
│  │               │  │               │  │               │        │
│  └───────────────┘  └───────┬───────┘  └───────────────┘        │
│                              │                                    │
│                     ┌────────▼────────┐                          │
│                     │  Row Level      │                          │
│                     │  Security (RLS) │                          │
│                     └─────────────────┘                          │
└───────────────────────────────────────────────────────────────────┘
```

## Component Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        App.tsx                               │
│                    (Route Configuration)                     │
└────────────────────────────┬────────────────────────────────┘
                             │
                ┌────────────┴────────────┐
                │                         │
        ┌───────▼────────┐       ┌───────▼────────┐
        │  AuthProvider  │       │     Layout     │
        │   (Context)    │       │  (Navigation)  │
        └───────┬────────┘       └───────┬────────┘
                │                        │
                └────────────┬───────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
   ┌────▼────┐         ┌────▼────┐         ┌────▼────┐
   │  Pages  │         │  Pages  │         │  Pages  │
   │  Home   │         │Resources│         │  Admin  │
   │ Topics  │         │Practice │         │Dashboard│
   └─────────┘         └─────────┘         └─────────┘
```

## Data Flow

### Resource Submission Flow

```
┌──────────┐
│ Student  │
└────┬─────┘
     │ 1. Submit Resource
     ▼
┌─────────────────┐
│ Resources Page  │
└────┬────────────┘
     │ 2. POST /resources
     ▼
┌─────────────────┐
│ Supabase Client │
└────┬────────────┘
     │ 3. Insert with status='pending'
     ▼
┌─────────────────┐
│   Database      │
│  (resources)    │
└────┬────────────┘
     │ 4. RLS Check (user owns resource)
     ▼
┌─────────────────┐
│  Success/Error  │
└─────────────────┘
```

### Approval Workflow

```
┌──────────────┐
│   Pending    │
│  Submission  │
└──────┬───────┘
       │
       ▼
┌──────────────┐
│ Admin/Mod    │
│  Reviews     │
└──────┬───────┘
       │
   ┌───┴───┐
   │       │
   ▼       ▼
┌─────┐ ┌─────┐
│Approve│Reject│
└──┬──┘ └──┬──┘
   │       │
   ▼       ▼
┌─────┐ ┌─────┐
│Live │ │Back │
│     │ │to   │
│     │ │User │
└─────┘ └─────┘
```

## Authentication Flow

```
┌──────────┐
│   User   │
└────┬─────┘
     │ 1. Enter credentials
     ▼
┌─────────────────┐
│  Login Page     │
└────┬────────────┘
     │ 2. signIn()
     ▼
┌─────────────────┐
│ AuthContext     │
└────┬────────────┘
     │ 3. Supabase Auth
     ▼
┌─────────────────┐
│ Supabase Auth   │
└────┬────────────┘
     │ 4. Verify credentials
     ▼
┌─────────────────┐
│ Create Session  │
└────┬────────────┘
     │ 5. Fetch user role
     ▼
┌─────────────────┐
│  user_roles     │
│    table        │
└────┬────────────┘
     │ 6. Set user + role in context
     ▼
┌─────────────────┐
│ Redirect to     │
│   Dashboard     │
└─────────────────┘
```

## Database Schema Relationships

```
┌──────────────┐
│    users     │
│──────────────│
│ id (PK)      │◄─────┐
│ email        │      │
│ full_name    │      │
└──────────────┘      │
                      │
┌──────────────┐      │
│  user_roles  │      │
│──────────────│      │
│ id (PK)      │      │
│ user_id (FK) │──────┘
│ role         │
└──────────────┘

┌──────────────┐      ┌──────────────┐
│  resources   │      │  bookmarks   │
│──────────────│      │──────────────│
│ id (PK)      │◄─────│ resource_id  │
│ title        │      │ user_id      │
│ content      │      └──────────────┘
│ type         │
│ topic        │      ┌──────────────┐
│ status       │      │    votes     │
│ submitted_by │      │──────────────│
│ upvotes      │◄─────│ resource_id  │
│ downvotes    │      │ user_id      │
└──────────────┘      │ vote_type    │
                      └──────────────┘

┌──────────────┐
│resource_     │
│  reviews     │
│──────────────│
│ id (PK)      │
│ resource_id  │──────►resources
│ reviewer_id  │──────►users
│ status       │
│ feedback     │
└──────────────┘
```

## Security Architecture

### Row Level Security (RLS)

```
┌─────────────────────────────────────────────────────────┐
│                    Database Layer                        │
│                                                          │
│  ┌────────────────────────────────────────────────┐    │
│  │              RLS Policies                       │    │
│  │                                                 │    │
│  │  ┌──────────────────────────────────────┐     │    │
│  │  │ Resources Table                       │     │    │
│  │  │ • Anyone can view approved            │     │    │
│  │  │ • Users can view own submissions      │     │    │
│  │  │ • Users can create (own only)         │     │    │
│  │  │ • Admins/Mods can update any          │     │    │
│  │  └──────────────────────────────────────┘     │    │
│  │                                                 │    │
│  │  ┌──────────────────────────────────────┐     │    │
│  │  │ User Roles Table                      │     │    │
│  │  │ • Anyone can view roles               │     │    │
│  │  │ • Only admins can modify              │     │    │
│  │  └──────────────────────────────────────┘     │    │
│  │                                                 │    │
│  └────────────────────────────────────────────────┘    │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

### Role-Based Access Control

```
┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐
│  Guest   │  │ Student  │  │Moderator │  │  Admin   │
└────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘
     │             │              │              │
     │ View        │ View         │ View         │ View
     │ Public      │ Public       │ Public       │ All
     │             │              │              │
     │             │ Submit       │ Submit       │ Submit
     │             │ Content      │ Content      │ Content
     │             │              │              │
     │             │ Vote &       │ Vote &       │ Vote &
     │             │ Bookmark     │ Bookmark     │ Bookmark
     │             │              │              │
     │             │              │ Review       │ Review
     │             │              │ Content      │ Content
     │             │              │              │
     │             │              │              │ Approve/
     │             │              │              │ Reject
     │             │              │              │
     │             │              │              │ Manage
     │             │              │              │ Users
     ▼             ▼              ▼              ▼
```

## State Management

```
┌─────────────────────────────────────────────────────┐
│              Application State                       │
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │         React Query Cache                   │    │
│  │  ┌──────────────┐  ┌──────────────┐        │    │
│  │  │  Resources   │  │   Projects   │        │    │
│  │  │    Query     │  │    Query     │        │    │
│  │  └──────────────┘  └──────────────┘        │    │
│  │  ┌──────────────┐  ┌──────────────┐        │    │
│  │  │   Practice   │  │  Interview   │        │    │
│  │  │    Query     │  │    Query     │        │    │
│  │  └──────────────┘  └──────────────┘        │    │
│  └────────────────────────────────────────────┘    │
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │         React Context                       │    │
│  │  ┌──────────────────────────────────┐      │    │
│  │  │      AuthContext                  │      │    │
│  │  │  • user                           │      │    │
│  │  │  • role                           │      │    │
│  │  │  • loading                        │      │    │
│  │  │  • signIn/signUp/signOut          │      │    │
│  │  └──────────────────────────────────┘      │    │
│  └────────────────────────────────────────────┘    │
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │         Component State                     │    │
│  │  • Form inputs                              │    │
│  │  • UI toggles                               │    │
│  │  • Local filters                            │    │
│  └────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌─────────────────────────────────────────────────────┐
│                   CDN / Edge                         │
│              (Vercel/Netlify Edge)                   │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────┐
│              Static Assets                           │
│         (HTML, CSS, JS, Images)                      │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────┐
│              React Application                       │
│           (Client-Side Rendering)                    │
└────────────────────┬────────────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────┐
│              Supabase Backend                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │   Auth   │  │ Database │  │ Storage  │          │
│  └──────────┘  └──────────┘  └──────────┘          │
└─────────────────────────────────────────────────────┘
```

## Technology Stack

```
┌─────────────────────────────────────────────────────┐
│                   Frontend                           │
│  ┌──────────────────────────────────────────────┐  │
│  │ React 18 + TypeScript                        │  │
│  │ Vite (Build Tool)                            │  │
│  │ React Router (Routing)                       │  │
│  │ TanStack Query (Data Fetching)               │  │
│  │ Tailwind CSS (Styling)                       │  │
│  │ shadcn/ui (Components)                       │  │
│  │ Lucide React (Icons)                         │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                   Backend                            │
│  ┌──────────────────────────────────────────────┐  │
│  │ Supabase                                     │  │
│  │ • PostgreSQL Database                        │  │
│  │ • Authentication                             │  │
│  │ • Row Level Security                         │  │
│  │ • Storage                                    │  │
│  │ • Edge Functions (ready)                     │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                 Development                          │
│  ┌──────────────────────────────────────────────┐  │
│  │ TypeScript (Type Safety)                     │  │
│  │ ESLint (Linting)                             │  │
│  │ Prettier (Formatting)                        │  │
│  │ Git (Version Control)                        │  │
│  └──────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

## Performance Optimization

```
┌─────────────────────────────────────────────────────┐
│              Performance Strategy                    │
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │ Code Splitting                              │    │
│  │ • Route-based splitting                     │    │
│  │ • Component lazy loading                    │    │
│  └────────────────────────────────────────────┘    │
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │ Caching                                     │    │
│  │ • React Query cache                         │    │
│  │ • Browser cache                             │    │
│  │ • CDN cache                                 │    │
│  └────────────────────────────────────────────┘    │
│                                                      │
│  ┌────────────────────────────────────────────┐    │
│  │ Optimization                                │    │
│  │ • Image optimization                        │    │
│  │ • Bundle size optimization                  │    │
│  │ • Database query optimization               │    │
│  └────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────┘
```

## Scalability Considerations

### Horizontal Scaling
- Supabase handles database scaling automatically
- Static assets served via CDN
- Stateless frontend (easy to replicate)

### Vertical Scaling
- Database can be upgraded in Supabase
- More powerful compute for edge functions
- Increased storage capacity

### Future Enhancements
- Redis for caching layer
- Message queue for async tasks
- Microservices for specific features
- GraphQL API for complex queries

---

**Last Updated**: January 14, 2026
**Version**: 0.1.0
