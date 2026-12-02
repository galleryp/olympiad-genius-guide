-- Welcome questions asked once after sign-up.
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS gender TEXT,
  ADD COLUMN IF NOT EXISTS country TEXT,
  ADD COLUMN IF NOT EXISTS preferred_language TEXT,
  ADD COLUMN IF NOT EXISTS learning_goals TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS onboarded_at TIMESTAMP WITH TIME ZONE;

ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_gender_check,
  ADD CONSTRAINT profiles_gender_check
    CHECK (gender IS NULL OR gender IN ('female', 'male', 'nonbinary', 'undisclosed')),
  DROP CONSTRAINT IF EXISTS profiles_country_check,
  ADD CONSTRAINT profiles_country_check
    CHECK (country IS NULL OR country ~ '^[A-Z]{2}$');

-- People who already have an account are not sent back through the welcome flow.
UPDATE public.profiles SET onboarded_at = created_at WHERE onboarded_at IS NULL;

-- Profiles now hold gender and country, and they already held email addresses.
-- The original policy let any signed-in user read every profile. Nothing in the
-- app reads another user's row, so restrict reads to the owner.
DROP POLICY IF EXISTS "Users can view all profiles" ON public.profiles;
DROP POLICY IF EXISTS "Users can view own profile" ON public.profiles;
CREATE POLICY "Users can view own profile"
ON public.profiles FOR SELECT
TO authenticated
USING (auth.uid() = id);

-- Make the update policy explicit about the row a user may write.
DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile"
ON public.profiles FOR UPDATE
TO authenticated
USING (auth.uid() = id)
WITH CHECK (auth.uid() = id);

-- Google and Apple supply the name as "name"; email sign-up supplies "full_name".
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
    COALESCE(
      NULLIF(NEW.raw_user_meta_data->>'full_name', ''),
      NULLIF(NEW.raw_user_meta_data->>'name', ''),
      ''
    )
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;
