import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import LatexRenderer from "@/components/LatexRenderer";
import { cn } from "@/lib/utils";

const problem = {
  source: "AMC 10 style, algebra",
  text: "For how many real values of $k$ does $x^2 + kx + 9 = 0$ have exactly one real solution?",
  choices: ["$0$", "$1$", "$2$", "$4$", "infinitely many"],
  answer: 2,
  hint: "Exactly one real solution means the discriminant is zero.",
  solution: "Set $k^2 - 4 \\cdot 9 = 0$. Then $k^2 = 36$, so $k = 6$ or $k = -6$: two values.",
};

const LETTERS = ["A", "B", "C", "D", "E"];

/** A real, answerable problem on the home page: the product, not a picture of it. */
const TryProblem = () => {
  const [picked, setPicked] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);

  const solved = picked === problem.answer;
  const missed = picked !== null && !solved;

  return (
    <section aria-label="Sample problem" className="rounded-xl border bg-card shadow-medium">
      <header className="flex items-center justify-between border-b px-5 py-3 text-sm">
        <span className="font-semibold">Try one</span>
        <span className="text-muted-foreground">{problem.source}</span>
      </header>

      <div className="px-5 py-5">
        <LatexRenderer content={problem.text} className="!prose-base text-[17px] leading-relaxed text-foreground" />

        <div role="radiogroup" aria-label="Answer choices" className="mt-5 grid gap-2">
          {problem.choices.map((choice, i) => {
            const isPicked = picked === i;
            const isAnswer = i === problem.answer;
            return (
              <button
                key={choice}
                type="button"
                role="radio"
                aria-checked={isPicked}
                disabled={solved}
                onClick={() => setPicked(i)}
                className={cn(
                  "flex min-h-12 items-center gap-3 rounded-lg border px-3 py-2 text-left transition-colors",
                  isPicked && solved && "border-success bg-success/10",
                  isPicked && !solved && "border-destructive bg-destructive/10",
                  !isPicked && !solved && "hover:border-foreground/40",
                  !isPicked && solved && "opacity-60",
                )}
              >
                <span className={cn("bubble", isPicked && (isAnswer ? "bubble-correct" : "bubble-wrong"))}>{LETTERS[i]}</span>
                <LatexRenderer content={choice} className="text-foreground" />
              </button>
            );
          })}
        </div>

        <div aria-live="polite" className="mt-4 min-h-[4.5rem] text-[15px]">
          {solved && (
            <>
              <p className="font-semibold text-success">Correct.</p>
              <LatexRenderer content={problem.solution} className="mt-1 text-muted-foreground" />
            </>
          )}
          {missed && (
            <>
              <p className="font-semibold text-destructive">Not that one. Try again.</p>
              <LatexRenderer content={`Hint: ${problem.hint}`} className="mt-1 text-muted-foreground" />
            </>
          )}
          {picked === null && showHint && (
            <LatexRenderer content={`Hint: ${problem.hint}`} className="text-muted-foreground" />
          )}
        </div>
      </div>

      <footer className="flex items-center justify-between gap-3 border-t px-5 py-3">
        {solved ? (
          <>
            <span className="text-sm text-muted-foreground">There are more where that came from.</span>
            <Button asChild size="sm">
              <Link to="/auth?mode=signup">Keep practicing</Link>
            </Button>
          </>
        ) : (
          <>
            <span className="text-sm text-muted-foreground">Pick an answer. Nothing is recorded.</span>
            <Button variant="ghost" size="sm" onClick={() => setShowHint(true)} disabled={showHint || missed}>
              Show a hint
            </Button>
          </>
        )}
      </footer>
    </section>
  );
};

export default TryProblem;
