-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table
create table profiles (
  user_id uuid references auth.users not null primary key,
  email text,
  university text,
  degree text,
  level text,
  preferences_json jsonb default '{}'::jsonb,
  availability_json jsonb default '{}'::jsonb,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- CV Files table
create table cv_files (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  storage_path text not null,
  extracted_text text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Agent Sessions
create table agent_sessions (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Agent Messages
create table agent_messages (
  id uuid default uuid_generate_v4() primary key,
  session_id uuid references agent_sessions not null,
  role text not null, -- 'user' or 'agent'
  content text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Jobs table
create table jobs (
  id uuid default uuid_generate_v4() primary key,
  source text not null, -- 'partner', 'greenhouse', 'lever'
  company text not null,
  title text not null,
  city text,
  remote_type text, -- 'remote', 'hybrid', 'onsite'
  hours_per_week int,
  description text,
  requirements text,
  application_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  expires_at timestamp with time zone,
  is_active boolean default true,
  embedding_vector vector(768) -- Optional, requires pgvector extension
);

-- Saved Jobs
create table saved_jobs (
  user_id uuid references auth.users not null,
  job_id uuid references jobs not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (user_id, job_id)
);

-- Applications
create table applications (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references auth.users not null,
  job_id uuid references jobs not null,
  status text default 'saved', -- 'saved', 'applied', 'interview', 'offer', 'rejected'
  notes text,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Partner Companies
create table partner_companies (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  source_type text, -- 'greenhouse', 'lever', 'manual'
  source_config_json jsonb default '{}'::jsonb
);

-- RLS Policies

-- Profiles: Users can view and edit their own profile
alter table profiles enable row level security;
create policy "Users can view own profile" on profiles for select using (auth.uid() = user_id);
create policy "Users can update own profile" on profiles for update using (auth.uid() = user_id);
create policy "Users can insert own profile" on profiles for insert with check (auth.uid() = user_id);

-- CV Files: Users can access their own CVs
alter table cv_files enable row level security;
create policy "Users can view own cvs" on cv_files for select using (auth.uid() = user_id);
create policy "Users can upload own cvs" on cv_files for insert with check (auth.uid() = user_id);

-- Agent Sessions/Messages: Private to user
alter table agent_sessions enable row level security;
create policy "Users own sessions" on agent_sessions for all using (auth.uid() = user_id);

alter table agent_messages enable row level security;
create policy "Users own messages" on agent_messages for all using (
  session_id in (select id from agent_sessions where user_id = auth.uid())
);

-- Jobs: Publicly readable, admin writable (omitting admin policies for simplicity here)
alter table jobs enable row level security;
create policy "Jobs are public" on jobs for select using (true);

-- Saved Jobs: Private
alter table saved_jobs enable row level security;
create policy "Users manage saved jobs" on saved_jobs for all using (auth.uid() = user_id);

-- Applications: Private
alter table applications enable row level security;
create policy "Users manage applications" on applications for all using (auth.uid() = user_id);

