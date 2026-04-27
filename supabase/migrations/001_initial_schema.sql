-- ============================================================
-- Community Blog: Supabase SQL Setup
-- Run this in the Supabase SQL Editor (https://app.supabase.com)
-- ============================================================

-- 1. Create the posts table
create table if not exists public.posts (
  id          text        primary key default gen_random_uuid()::text,
  title       text        not null,
  slug        text        not null unique,
  excerpt     text,
  content     text        not null,
  cover_image text,
  category    text        not null default 'General',
  published   boolean     not null default false,
  author_id   text        not null,
  author_name text        not null,
  author_image text,
  reading_time int,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- 2. Auto-update updated_at on row changes
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger posts_updated_at
  before update on public.posts
  for each row execute procedure public.set_updated_at();

-- 3. Enable Row Level Security
alter table public.posts enable row level security;

-- 4. RLS Policies
-- Allow anyone to read published posts
create policy "Public: read published posts"
  on public.posts for select
  using (published = true);

-- Authors can read their own drafts
create policy "Author: read own posts"
  on public.posts for select
  using (author_id = auth.uid()::text);

-- Authors can insert their own posts
create policy "Author: insert own posts"
  on public.posts for insert
  with check (author_id = auth.uid()::text);

-- Authors can update their own posts
create policy "Author: update own posts"
  on public.posts for update
  using (author_id = auth.uid()::text);

-- Authors can delete their own posts
create policy "Author: delete own posts"
  on public.posts for delete
  using (author_id = auth.uid()::text);

-- 5. Create Storage bucket for blog images
-- Run this if the bucket doesn't exist yet:
insert into storage.buckets (id, name, public)
values ('blog-images', 'blog-images', true)
on conflict (id) do nothing;

-- 6. Storage RLS: allow public reads
create policy "Public: read blog images"
  on storage.objects for select
  using (bucket_id = 'blog-images');

-- 7. Storage RLS: only authenticated users can upload
create policy "Auth: upload blog images"
  on storage.objects for insert
  with check (
    bucket_id = 'blog-images'
    and auth.role() = 'authenticated'
  );

-- 8. Storage RLS: users can delete their own uploads
create policy "Auth: delete own blog images"
  on storage.objects for delete
  using (
    bucket_id = 'blog-images'
    and auth.uid()::text = (storage.foldername(name))[2]
  );

-- ============================================================
-- Note: This project uses Prisma ORM for most DB operations.
-- The above table DDL is for reference and direct RLS setup.
-- Run `npx prisma db push` to create the table via Prisma instead.
-- ============================================================
