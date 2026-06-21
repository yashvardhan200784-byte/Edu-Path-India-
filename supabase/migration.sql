-- ==========================================
-- Database Schema for EduPath India
-- ==========================================

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Users Profile Table (references auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS on users
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read-access to user profiles"
  ON public.users FOR SELECT USING (true);

CREATE POLICY "Allow users to update their own profile"
  ON public.users FOR UPDATE USING (auth.uid() = id);

-- Trigger to automatically create a profile after signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name, avatar_url)
  VALUES (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.email),
    coalesce(new.raw_user_meta_data->>'avatar_url', '')
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();


-- 2. Roadmaps Table
CREATE TABLE IF NOT EXISTS public.roadmaps (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  exam TEXT,
  duration TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  estimated_time TEXT NOT NULL,
  description TEXT NOT NULL,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS on roadmaps
ALTER TABLE public.roadmaps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to roadmaps"
  ON public.roadmaps FOR SELECT USING (true);


-- 3. Roadmap Stages Table
CREATE TABLE IF NOT EXISTS public.roadmap_stages (
  id TEXT PRIMARY KEY, -- text ID like 'stage-gate-m1' to support stable hardcoded identifiers
  roadmap_id UUID REFERENCES public.roadmaps(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  stage_type TEXT CHECK (stage_type IN ('Beginner', 'Intermediate', 'Advanced')) NOT NULL,
  sequence_order INTEGER NOT NULL,
  description TEXT NOT NULL,
  learning_objectives JSONB DEFAULT '[]'::jsonb NOT NULL,
  weekly_milestones JSONB DEFAULT '[]'::jsonb NOT NULL,
  topic_checklist JSONB DEFAULT '[]'::jsonb NOT NULL,
  pyq_target INTEGER DEFAULT 0 NOT NULL
);

-- Enable RLS on roadmap stages
ALTER TABLE public.roadmap_stages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to roadmap stages"
  ON public.roadmap_stages FOR SELECT USING (true);


-- 4. Resources Table
CREATE TABLE IF NOT EXISTS public.resources (
  id TEXT PRIMARY KEY, -- text ID like 'res-gate-m1-1'
  stage_id TEXT REFERENCES public.roadmap_stages(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  resource_type TEXT CHECK (resource_type IN ('Playlist', 'Notes', 'NPTEL', 'Video', 'Website', 'Book')) NOT NULL,
  url TEXT NOT NULL
);

-- Enable RLS on resources
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access to resources"
  ON public.resources FOR SELECT USING (true);


-- 5. User Saved Roadmaps (Bookmarked/Subscribed)
CREATE TABLE IF NOT EXISTS public.user_saved_roadmaps (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  roadmap_id UUID REFERENCES public.roadmaps(id) ON DELETE CASCADE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, roadmap_id)
);

-- Enable RLS on saved roadmaps
ALTER TABLE public.user_saved_roadmaps ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow users to view their own saved roadmaps"
  ON public.user_saved_roadmaps FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Allow users to save roadmaps"
  ON public.user_saved_roadmaps FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Allow users to delete their saved roadmaps"
  ON public.user_saved_roadmaps FOR DELETE USING (auth.uid() = user_id);


-- 6. User Progress Table
CREATE TABLE IF NOT EXISTS public.user_progress (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE NOT NULL,
  roadmap_id UUID REFERENCES public.roadmaps(id) ON DELETE CASCADE NOT NULL,
  stage_id TEXT REFERENCES public.roadmap_stages(id) ON DELETE CASCADE NOT NULL,
  completed_topics JSONB DEFAULT '[]'::jsonb NOT NULL,
  pyqs_solved INTEGER DEFAULT 0 NOT NULL,
  is_completed BOOLEAN DEFAULT false NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id, stage_id)
);

-- Enable RLS on user progress
ALTER TABLE public.user_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow users to view their own progress"
  ON public.user_progress FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Allow users to insert/update their own progress"
  ON public.user_progress FOR ALL USING (auth.uid() = user_id);
