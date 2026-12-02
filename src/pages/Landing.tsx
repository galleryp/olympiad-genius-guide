import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { returnedFromProvider } from "@/lib/authReturn";
import { contests, contestsBySubject, subjectFill, subjects } from "@/data/contests";
import { community } from "@/data/community";
import Logo from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";
import TryProblem from "@/components/landing/TryProblem";

const tools = [
  {
    name: "Hints, one step at a time",
    body: "Every problem comes with up to three hints. Each gives you the next move and stops, so the solving is still yours.",
  },
  {
    name: "A tutor that asks before it tells",
    body: "Stuck after the hints? The AI tutor works through the problem with you by asking questions, the way a good coach would.",
  },
  {
    name: "New problems when you run out",
    body: "Finish a set and the generator writes more in the same style and difficulty, so there is always another one to try.",
  },
  {
    name: "Flashcards and AP unit notes",
    body: "Review formulas and definitions as cards, make your own, or generate a deck for any topic you name.",
  },
  {
    name: "A study plan around your test date",
    body: "Tell it which contest and how many days you have. It lays out what to cover each day and tracks what you finish.",
  },
  {
    name: "Progress by topic",
    body: "See your accuracy for each topic and the concepts you keep missing, so you know what to practice next.",
  },
];

const Landing = () => {
  const navigate = useNavigate();
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(Boolean(session));
      // If a sign-in provider sent the browser here instead of the callback page, carry on into the app.
      if (session && returnedFromProvider) navigate("/dashboard", { replace: true });
    });
    return () => subscription.unsubscribe();
  }, [navigate]);

  const startHref = signedIn ? "/dashboard" : "/auth?mode=signup";

  return (
    <div className="min-h-screen bg-background">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-card focus:px-3 focus:py-2">
        Skip to content
      </a>

      <p className="bg-[hsl(222_54%_14%)] px-4 py-2 text-center text-sm font-medium text-white">
        Mobile app coming January 2027
      </p>

      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4 sm:px-6">
          <Link to="/" aria-label="OlympiadOS home">
            <Logo className="text-lg" />
          </Link>
          <nav aria-label="Sections" className="hidden flex-1 items-center gap-1 md:flex">
            <a href="#contests" className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">Contests</a>
            <a href="#tools" className="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">What you get</a>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            {signedIn ? (
              <Button asChild>
                <Link to="/dashboard">Open practice</Link>
              </Button>
            ) : (
              <>
                <Button asChild variant="ghost" className="hidden sm:inline-flex">
                  <Link to="/auth">Sign in</Link>
                </Button>
                <Button asChild>
                  <Link to="/auth?mode=signup">Start free</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      <main id="main">
        <section className="paper-grid border-b">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:gap-16">
            <div>
              <h1 className="max-w-[16ch] text-[2.6rem] font-extrabold leading-[1.04] sm:text-6xl">
                The practice room for math and science olympiads.
              </h1>
              <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-muted-foreground">
                Work through contest-style problems for AMC, AIME, USAPhO, USABO and USNCO. Get a hint when you're
                stuck, read the full solution after, and see which topics you keep missing.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button asChild size="lg" className="h-12 px-6 text-base font-semibold">
                  <Link to={startHref}>{signedIn ? "Open practice" : "Start practicing free"}</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 bg-card px-6 text-base">
                  <a href="#contests">Browse contests</a>
                </Button>
              </div>
              <p className="mt-8 text-[15px] text-muted-foreground">
                <span className="font-semibold text-foreground">{community.learners} students</span> in{" "}
                <span className="font-semibold text-foreground">{community.countries} countries</span> have practiced here.
                It costs nothing, and there is no paid tier.
              </p>
            </div>

            <TryProblem />
          </div>
        </section>

        <section id="contests" className="scroll-mt-20 border-b">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <h2 className="text-3xl sm:text-4xl">{contests.length} contests and exams</h2>
              <p className="mt-4 text-muted-foreground">
                Open any of them to see how the round works and start a timed or untimed set.
              </p>
              <p className="mt-4 text-sm text-muted-foreground">
                Preparing for something that isn't here?{" "}
                <a href="mailto:gowripaliwal@gmail.com?subject=Contest%20request" className="font-medium text-primary underline-offset-4 hover:underline">
                  Ask us to add it
                </a>
                .
              </p>
            </div>

            <div className="gap-8 sm:columns-2">
              {subjects.map((subject) => (
                <div key={subject} className="mb-8 break-inside-avoid">
                  <h3 className="mb-2 flex items-center gap-2 text-sm font-semibold text-muted-foreground">
                    <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full" style={{ background: `hsl(${subjectFill[subject]})` }} />
                    {subject}
                  </h3>
                  <ul className="divide-y overflow-hidden rounded-lg border bg-card">
                    {contestsBySubject(subject).map((contest) => (
                      <li key={contest.id}>
                        <Link to={`/contest/${contest.id}`} className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-accent/60">
                          <span className="min-w-0 flex-1">
                            <span className="block font-semibold">{contest.name}</span>
                            <span className="block text-sm text-muted-foreground">{contest.description}</span>
                          </span>
                          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="tools" className="scroll-mt-20 border-b bg-card">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <h2 className="max-w-[22ch] text-3xl sm:text-4xl">Built for the hour after you get a problem wrong</h2>
            <dl className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((tool) => (
                <div key={tool.name} className="border-t-2 border-foreground pt-4">
                  <dt className="text-lg font-bold">{tool.name}</dt>
                  <dd className="mt-2 leading-relaxed text-muted-foreground">{tool.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="bg-[hsl(222_54%_14%)] text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="max-w-[24ch] text-3xl sm:text-4xl">Where you live shouldn't decide what you get to learn.</h2>
              <p className="mt-4 max-w-[56ch] text-white/70">
                That's why every contest, hint and tool on OlympiadOS is free. Create an account to save your progress.
              </p>
            </div>
            <Button asChild size="lg" className="h-12 shrink-0 bg-white px-6 text-base font-semibold text-[hsl(222_54%_14%)] hover:bg-white/90">
              <Link to={startHref}>{signedIn ? "Open practice" : "Create a free account"}</Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Logo className="text-base" />
        <div className="flex gap-6">
          <a href="#contests" className="hover:text-foreground">Contests</a>
          <a href="mailto:gowripaliwal@gmail.com" className="hover:text-foreground">Contact</a>
        </div>
        <p>© {new Date().getFullYear()} OlympiadOS</p>
      </footer>
    </div>
  );
};

export default Landing;
