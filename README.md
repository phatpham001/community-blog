# Community Blog

A high-performance, minimalist community blog inspired by ClaudeKit.cc.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript  
- **Styling**: Tailwind CSS v4 + Shadcn/UI
- **Auth**: Clerk
- **Database**: Supabase (PostgreSQL) via Prisma 7 ORM
- **Storage**: Supabase Storage
- **Deployment**: Vercel

## Setup

1. \\\
   cp .env.example .env.local
   \\\
   Fill in Clerk and Supabase credentials.

2. \\\
   npx prisma db push
   \\\

3. Create a \blog-images\ public bucket in Supabase Storage.

4. \\\
   npm run dev
   \\\

## Routes

| Route | Description |
|-------|-------------|
| \/\ | Landing page |
| \/blog\ | Public blog feed (ISR) |
| \/blog/[slug]\ | Individual post (ISR) |
| \/admin\ | Dashboard (protected) |
| \/admin/new\ | Create post (protected) |
| \/admin/edit/[id]\ | Edit post (protected) |
| \/sign-in\ | Clerk sign in |
| \/sign-up\ | Clerk sign up |
