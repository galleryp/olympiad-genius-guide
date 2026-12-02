import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Flame } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { contests, contestsBySubject, subjectFill, subjects, type Contest } from "@/data/contests";
import AppHeader from "@/components/AppHeader";

interface Stats {
  attempted: number;
  accuracy: number | null;
  streak: number;
}

const dayStamp = (value: string | Date) => {
  const d = new Date(value);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
};

const ContestRow = ({ contest }: { contest: Contest }) => (
  <li>
    <Link
      to={`/contest/${contest.id}`}
      className="group flex items-center gap-4 px-4 py-3.5 transition-colors hover:bg-accent/60 sm:px-5"
    >
      <span
        aria-hidden="true"
        className="h-9 w-1 shrink-0 rounded-full"
        style={{ background: `hsl(${subjectFill[contest.subject]})` }}
      />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{contest.name}</span>
        <span className="block truncate text-sm text-muted-foreground">{contest.description}</span>
      </span>
      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  </li>
);

const Dashboard = () => {
  const [name, setName] = useState("");
  const [goals, setGoals] = useState<string[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || !active) return;

      // select("*") so this still works before the onboarding columns exist.
      const [{ data: profile }, { data: attempts }] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", user.id).maybeSingle(),
        supabase.from("problem_attempts").select("correct, attempted_at").eq("user_id", user.id),
      ]);
      if (!active) return;

      const fullName = profile?.full_name || (user.user_metadata?.full_name as string | undefined) || "";
      setName(fullName.trim().split(/\s+/)[0] ?? "");
      setGoals(profile?.learning_goals ?? []);

      const list = attempts ?? [];
      const days = new Set(list.map((a) => dayStamp(a.attempted_at)));
      const cursor = new Date();
      // A streak survives until the end of today, so start from yesterday if today is still empty.
      if (!days.has(dayStamp(cursor))) cursor.setDate(cursor.getDate() - 1);
      let streak = 0;
      while (days.has(dayStamp(cursor))) {
        streak++;
        cursor.setDate(cursor.getDate() - 1);
      }
      setStats({
        attempted: list.length,
        accuracy: list.length ? Math.round((list.filter((a) => a.correct).length / list.length) * 100) : null,
        streak,
      });
    };
    load().catch(() => active && setStats({ attempted: 0, accuracy: null, streak: 0 }));
    return () => {
      active = false;
    };
  }, []);

  const mine = useMemo(() => contests.filter((c) => goals.includes(c.id)), [goals]);

  return (
    <div className="min-h-screen bg-background pb-20">
      <AppHeader />

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        <section className="flex flex-col gap-6 py-10 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="text-3xl sm:text-4xl">{name ? `Welcome back, ${name}` : "Welcome back"}</h1>
            <p className="mt-2 text-muted-foreground">
              {stats && stats.attempted === 0
                ? "Pick a contest below and try your first problem."
                : "Pick a contest to keep going."}
            </p>
          </div>

          <dl className="grid grid-cols-3 divide-x rounded-lg border bg-card text-center" aria-busy={stats === null}>
            <div className="px-5 py-3">
              <dt className="text-sm text-muted-foreground">Attempted</dt>
              <dd className="text-2xl font-bold tabular-nums">{stats ? stats.attempted.toLocaleString() : "–"}</dd>
            </div>
            <div className="px-5 py-3">
              <dt className="text-sm text-muted-foreground">Accuracy</dt>
              <dd className="text-2xl font-bold tabular-nums">{stats?.accuracy != null ? `${stats.accuracy}%` : "–"}</dd>
            </div>
            <div className="px-5 py-3">
              <dt className="text-sm text-muted-foreground">Day streak</dt>
              <dd className="flex items-center justify-center gap-1 text-2xl font-bold tabular-nums">
                {stats ? stats.streak : "–"}
                {stats && stats.streak > 0 && <Flame className="h-5 w-5 text-gold" aria-hidden="true" />}
              </dd>
            </div>
          </dl>
        </section>

        {mine.length > 0 && (
          <section aria-labelledby="mine-heading" className="mb-10">
            <h2 id="mine-heading" className="mb-3 text-lg">Your contests</h2>
            <ul className="divide-y overflow-hidden rounded-lg border bg-card">
              {mine.map((contest) => <ContestRow key={contest.id} contest={contest} />)}
            </ul>
          </section>
        )}

        <section aria-labelledby="all-heading">
          <h2 id="all-heading" className="mb-3 text-lg">{mine.length > 0 ? "Everything else" : "All contests"}</h2>
          <div className="gap-6 lg:columns-2">
            {subjects.map((subject) => {
              const rows = contestsBySubject(subject).filter((c) => !goals.includes(c.id));
              if (rows.length === 0) return null;
              return (
                <div key={subject} className="mb-6 break-inside-avoid">
                  <h3 className="mb-2 text-sm font-semibold text-muted-foreground">{subject}</h3>
                  <ul className="divide-y overflow-hidden rounded-lg border bg-card">
                    {rows.map((contest) => <ContestRow key={contest.id} contest={contest} />)}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
