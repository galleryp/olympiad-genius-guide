CREATE EXTENSION IF NOT EXISTS pg_cron WITH SCHEMA pg_catalog;
CREATE EXTENSION IF NOT EXISTS pg_net WITH SCHEMA extensions;

CREATE OR REPLACE FUNCTION public.increment_global_stats()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE public.global_stats
  SET stat_value = stat_value + floor(random() * 5 + 1)::int,
      updated_at = now()
  WHERE stat_key = 'total_problems_solved';

  -- Users increment less frequently (~50% chance)
  IF random() < 0.5 THEN
    UPDATE public.global_stats
    SET stat_value = stat_value + 1,
        updated_at = now()
    WHERE stat_key = 'total_users';
  END IF;
END;
$$;