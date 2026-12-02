import { supabase } from "@/integrations/supabase/client";

export const GENDER_OPTIONS = [
  { value: "female", label: "Girl / woman" },
  { value: "male", label: "Boy / man" },
  { value: "nonbinary", label: "Non-binary" },
  { value: "undisclosed", label: "Prefer not to say" },
] as const;

export interface OnboardingAnswers {
  learning_goals: string[];
  preferred_language: string;
  country: string | null;
  gender: string | null;
}

/** Remembers the answer per user for this visit so route changes don't refetch. */
const onboardedCache = new Map<string, boolean>();

/**
 * Whether this user still needs the welcome questions.
 * Fails open: if the profile can't be read (offline, or the database migration
 * hasn't been applied yet) nobody gets locked out of the app.
 */
export const needsOnboarding = async (userId: string): Promise<boolean> => {
  const cached = onboardedCache.get(userId);
  if (cached !== undefined) return !cached;

  const { data, error } = await supabase.from("profiles").select("onboarded_at").eq("id", userId).maybeSingle();
  if (error || !data) return false;

  const done = data.onboarded_at !== null;
  onboardedCache.set(userId, done);
  return !done;
};

export const saveOnboarding = async (userId: string, answers: OnboardingAnswers) => {
  const { error } = await supabase
    .from("profiles")
    .update({ ...answers, onboarded_at: new Date().toISOString() })
    .eq("id", userId);
  if (!error) onboardedCache.set(userId, true);
  return { error };
};

export const getLearningGoals = async (userId: string): Promise<string[]> => {
  const { data } = await supabase.from("profiles").select("learning_goals").eq("id", userId).maybeSingle();
  return data?.learning_goals ?? [];
};
