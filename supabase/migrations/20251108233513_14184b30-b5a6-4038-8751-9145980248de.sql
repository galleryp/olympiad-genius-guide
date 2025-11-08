-- Create problem_attempts table to track student progress
CREATE TABLE IF NOT EXISTS public.problem_attempts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  problem_id TEXT NOT NULL,
  olympiad_id TEXT NOT NULL,
  correct BOOLEAN NOT NULL DEFAULT false,
  attempts INT NOT NULL DEFAULT 1,
  time_spent_seconds INT,
  hints_used INT DEFAULT 0,
  ai_help_used BOOLEAN DEFAULT false,
  concept_tags TEXT[],
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_problem_attempts_user ON public.problem_attempts(user_id);
CREATE INDEX IF NOT EXISTS idx_problem_attempts_problem ON public.problem_attempts(problem_id);
CREATE INDEX IF NOT EXISTS idx_problem_attempts_olympiad ON public.problem_attempts(olympiad_id);

-- Enable Row Level Security
ALTER TABLE public.problem_attempts ENABLE ROW LEVEL SECURITY;

-- Users can view their own attempts
CREATE POLICY "Users can view their own attempts" 
ON public.problem_attempts 
FOR SELECT 
USING (auth.uid() = user_id);

-- Users can create their own attempts
CREATE POLICY "Users can create their own attempts" 
ON public.problem_attempts 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Users can update their own attempts
CREATE POLICY "Users can update their own attempts" 
ON public.problem_attempts 
FOR UPDATE 
USING (auth.uid() = user_id);

-- Create trigger for automatic timestamp updates
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_problem_attempts_updated_at
BEFORE UPDATE ON public.problem_attempts
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Create weak_concepts table to track areas where students need improvement
CREATE TABLE IF NOT EXISTS public.weak_concepts (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  olympiad_id TEXT NOT NULL,
  concept_tag TEXT NOT NULL,
  incorrect_count INT NOT NULL DEFAULT 0,
  total_attempts INT NOT NULL DEFAULT 0,
  last_attempted TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  UNIQUE(user_id, olympiad_id, concept_tag)
);

-- Create index for weak concepts
CREATE INDEX IF NOT EXISTS idx_weak_concepts_user ON public.weak_concepts(user_id);
CREATE INDEX IF NOT EXISTS idx_weak_concepts_olympiad ON public.weak_concepts(olympiad_id);

-- Enable Row Level Security
ALTER TABLE public.weak_concepts ENABLE ROW LEVEL SECURITY;

-- RLS policies for weak_concepts
CREATE POLICY "Users can view their own weak concepts" 
ON public.weak_concepts 
FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own weak concepts" 
ON public.weak_concepts 
FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own weak concepts" 
ON public.weak_concepts 
FOR UPDATE 
USING (auth.uid() = user_id);