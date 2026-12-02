import { useEffect, useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Check, Loader2, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { contestsBySubject, subjects } from "@/data/contests";
import { getCountries, guessLocale, languages } from "@/data/locale";
import { GENDER_OPTIONS, saveOnboarding } from "@/lib/profile";
import Logo from "@/components/Logo";
import { cn } from "@/lib/utils";

const STEPS = ["What do you want to learn?", "Which language do you study in?", "Where are you learning from?", "How do you describe yourself?"];

const optionClass = (selected: boolean) =>
  cn(
    "flex min-h-11 w-full items-center justify-between gap-3 rounded-lg border bg-card px-4 py-2.5 text-left text-[15px] transition-colors",
    selected ? "border-primary bg-accent font-medium" : "border-border hover:border-foreground/40",
  );

const Onboarding = () => {
  const navigate = useNavigate();
  const guess = useMemo(guessLocale, []);
  const countries = useMemo(getCountries, []);

  const [userId, setUserId] = useState<string | null | undefined>(undefined);
  const [step, setStep] = useState(0);
  const [goals, setGoals] = useState<string[]>([]);
  const [language, setLanguage] = useState(guess.language);
  const [country, setCountry] = useState(guess.country);
  const [countryQuery, setCountryQuery] = useState("");
  const [gender, setGender] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setUserId(session?.user.id ?? null));
  }, []);

  const filteredCountries = useMemo(() => {
    const q = countryQuery.trim().toLowerCase();
    return q ? countries.filter((c) => c.label.toLowerCase().includes(q)) : countries;
  }, [countries, countryQuery]);

  if (userId === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background" role="status">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
        <span className="sr-only">Loading</span>
      </div>
    );
  }
  if (userId === null) return <Navigate to="/auth" replace />;

  const toggleGoal = (id: string) =>
    setGoals((current) => (current.includes(id) ? current.filter((g) => g !== id) : [...current, id]));

  const isLast = step === STEPS.length - 1;
  const canContinue = step === 0 ? goals.length > 0 : true;

  const finish = async () => {
    setSaving(true);
    setError(null);
    const { error: saveError } = await saveOnboarding(userId, {
      learning_goals: goals,
      preferred_language: language,
      country: country || null,
      gender,
    });
    setSaving(false);
    if (saveError) {
      setError("Your answers didn't save. Check your connection and try again.");
      return;
    }
    navigate("/dashboard", { replace: true });
  };

  const next = () => (isLast ? finish() : setStep((s) => s + 1));

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="flex items-center justify-between px-6 py-6 sm:px-10">
        <Logo className="text-lg" />
        <ol className="flex items-center gap-2" aria-label="Progress">
          {STEPS.map((label, i) => (
            <li key={label} aria-current={i === step ? "step" : undefined}>
              <span className={cn("bubble h-7 w-7 text-xs", i < step && "bubble-filled", i === step && "border-primary text-primary")}>
                {i < step ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : i + 1}
                <span className="sr-only">{`: ${label}${i < step ? " (done)" : ""}`}</span>
              </span>
            </li>
          ))}
        </ol>
      </header>

      <main className="mx-auto flex w-full max-w-xl flex-1 flex-col px-6 pb-32 pt-6 sm:pt-12">
        <h1 className="text-3xl sm:text-4xl">{STEPS[step]}</h1>

        {step === 0 && (
          <>
            <p className="mt-2 text-muted-foreground">Pick everything you're preparing for. These go to the top of your practice page.</p>
            <div className="mt-8 space-y-6">
              {subjects.map((subject) => (
                <fieldset key={subject}>
                  <legend className="mb-2 text-sm font-semibold text-muted-foreground">{subject}</legend>
                  <div className="flex flex-wrap gap-2">
                    {contestsBySubject(subject).map((contest) => {
                      const selected = goals.includes(contest.id);
                      return (
                        <button
                          key={contest.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => toggleGoal(contest.id)}
                          className={cn(
                            "inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[15px] font-medium transition-colors",
                            selected
                              ? "border-foreground bg-foreground text-background"
                              : "border-border bg-card hover:border-foreground/40",
                          )}
                        >
                          {selected && <Check className="h-4 w-4" aria-hidden="true" />}
                          {contest.name}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              ))}
            </div>
          </>
        )}

        {step === 1 && (
          <>
            <p className="mt-2 text-muted-foreground">We use this to plan translations. Problems are in English for now.</p>
            <div role="radiogroup" aria-label="Language" className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {languages.map((l) => (
                <button
                  key={l.value}
                  type="button"
                  role="radio"
                  aria-checked={language === l.value}
                  onClick={() => setLanguage(l.value)}
                  className={optionClass(language === l.value)}
                  lang={l.value === "other" ? undefined : l.value}
                >
                  {l.label}
                  {language === l.value && <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />}
                </button>
              ))}
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <p className="mt-2 text-muted-foreground">Optional. It tells us which contests and school calendars matter to you.</p>
            <div className="relative mt-8">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <Input
                value={countryQuery}
                onChange={(e) => setCountryQuery(e.target.value)}
                placeholder="Search countries"
                aria-label="Search countries"
                className="h-11 bg-card pl-9"
              />
            </div>
            <div role="radiogroup" aria-label="Country" className="mt-3 max-h-[46vh] space-y-1.5 overflow-y-auto pr-1">
              {filteredCountries.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  role="radio"
                  aria-checked={country === c.value}
                  onClick={() => setCountry(country === c.value ? "" : c.value)}
                  className={optionClass(country === c.value)}
                >
                  {c.label}
                  {country === c.value && <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />}
                </button>
              ))}
              {filteredCountries.length === 0 && (
                <p className="px-1 py-6 text-muted-foreground">No country matches "{countryQuery}". Check the spelling or skip this step.</p>
              )}
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <p className="mt-2 text-muted-foreground">
              Optional. We only use this in totals, to see who the platform is reaching. It's never shown to other students.
            </p>
            <div role="radiogroup" aria-label="Gender" className="mt-8 space-y-2">
              {GENDER_OPTIONS.map((g) => (
                <button
                  key={g.value}
                  type="button"
                  role="radio"
                  aria-checked={gender === g.value}
                  onClick={() => setGender(gender === g.value ? null : g.value)}
                  className={optionClass(gender === g.value)}
                >
                  {g.label}
                  {gender === g.value && <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />}
                </button>
              ))}
            </div>
          </>
        )}

        {error && (
          <p role="alert" className="mt-6 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}
      </main>

      <footer className="fixed inset-x-0 bottom-0 border-t bg-background/95 backdrop-blur">
        <div className="mx-auto flex w-full max-w-xl items-center justify-between gap-3 px-6 py-4">
          <Button variant="ghost" onClick={() => setStep((s) => s - 1)} disabled={step === 0 || saving}>
            Back
          </Button>
          <Button onClick={next} disabled={!canContinue || saving} className="h-11 min-w-36 text-base font-semibold">
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {isLast ? "Start practicing" : step === 0 && goals.length === 0 ? "Pick at least one" : "Continue"}
          </Button>
        </div>
      </footer>
    </div>
  );
};

export default Onboarding;
