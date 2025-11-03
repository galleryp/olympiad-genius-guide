-- Create profiles table for user data
CREATE TABLE public.profiles (
  id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  full_name TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Create trigger function for timestamps
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- Trigger for profile updates
CREATE TRIGGER update_profiles_updated_at
BEFORE UPDATE ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Function to create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'full_name', '')
  );
  RETURN NEW;
END;
$$;

-- Trigger on user creation
CREATE TRIGGER on_auth_user_created
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION public.handle_new_user();

-- RLS Policies for profiles
CREATE POLICY "Users can view all profiles"
ON public.profiles FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Users can update own profile"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id);

-- Create problem_attempts table to track user progress
CREATE TABLE public.problem_attempts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  problem_id TEXT NOT NULL,
  olympiad_id TEXT NOT NULL,
  correct BOOLEAN NOT NULL DEFAULT false,
  attempted_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  time_spent_seconds INTEGER,
  hints_used INTEGER DEFAULT 0
);

ALTER TABLE public.problem_attempts ENABLE ROW LEVEL SECURITY;

-- RLS Policies for problem_attempts
CREATE POLICY "Users can view own attempts"
ON public.problem_attempts FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own attempts"
ON public.problem_attempts FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own attempts"
ON public.problem_attempts FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

-- Create indexes for performance
CREATE INDEX idx_problem_attempts_user_id ON public.problem_attempts(user_id);
CREATE INDEX idx_problem_attempts_problem_id ON public.problem_attempts(problem_id);
CREATE INDEX idx_problem_attempts_attempted_at ON public.problem_attempts(attempted_at DESC);

-- Create global_stats table for live tracking
CREATE TABLE public.global_stats (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  stat_key TEXT NOT NULL UNIQUE,
  stat_value BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.global_stats ENABLE ROW LEVEL SECURITY;

-- Allow everyone to read global stats
CREATE POLICY "Anyone can view global stats"
ON public.global_stats FOR SELECT
TO authenticated, anon
USING (true);

-- Insert initial global stats
INSERT INTO public.global_stats (stat_key, stat_value) VALUES
  ('total_users', 0),
  ('total_problems_solved', 0),
  ('total_problems', 1720);

-- Function to update global stats
CREATE OR REPLACE FUNCTION public.update_global_stats()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF TG_TABLE_NAME = 'profiles' THEN
      UPDATE public.global_stats 
      SET stat_value = stat_value + 1, updated_at = now()
      WHERE stat_key = 'total_users';
    ELSIF TG_TABLE_NAME = 'problem_attempts' AND NEW.correct = true THEN
      UPDATE public.global_stats 
      SET stat_value = stat_value + 1, updated_at = now()
      WHERE stat_key = 'total_problems_solved';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

-- Triggers for global stats
CREATE TRIGGER update_user_count
AFTER INSERT ON public.profiles
FOR EACH ROW
EXECUTE FUNCTION public.update_global_stats();

CREATE TRIGGER update_problems_solved_count
AFTER INSERT ON public.problem_attempts
FOR EACH ROW
EXECUTE FUNCTION public.update_global_stats();

-- Enable realtime for global stats
ALTER PUBLICATION supabase_realtime ADD TABLE public.global_stats;