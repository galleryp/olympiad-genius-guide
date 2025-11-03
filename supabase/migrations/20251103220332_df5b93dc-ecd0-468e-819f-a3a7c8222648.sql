-- Update the trigger to count all problem attempts, not just correct ones
DROP TRIGGER IF EXISTS update_global_stats_on_attempt ON public.problem_attempts;

CREATE OR REPLACE FUNCTION public.update_global_stats()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
BEGIN
  IF TG_OP = 'INSERT' THEN
    IF TG_TABLE_NAME = 'profiles' THEN
      UPDATE public.global_stats 
      SET stat_value = stat_value + 1, updated_at = now()
      WHERE stat_key = 'total_users';
    ELSIF TG_TABLE_NAME = 'problem_attempts' THEN
      -- Count all attempts (viewed problems), not just correct ones
      UPDATE public.global_stats 
      SET stat_value = stat_value + 1, updated_at = now()
      WHERE stat_key = 'total_problems_solved';
    END IF;
  END IF;
  RETURN NEW;
END;
$function$;

CREATE TRIGGER update_global_stats_on_attempt
  AFTER INSERT ON public.problem_attempts
  FOR EACH ROW
  EXECUTE FUNCTION public.update_global_stats();