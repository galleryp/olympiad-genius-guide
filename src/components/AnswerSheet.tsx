const LETTERS = ["A", "B", "C", "D", "E"];
// A fixed fill pattern so the sheet looks half-finished, the same on every render.
const FILLED = [2, 0, 3, 1, 4, 2, 1, 3, 0, 2, -1, -1, -1, -1];

/** Decorative answer sheet used beside the sign-in form. */
export const AnswerSheet = ({ startAt = 1 }: { startAt?: number }) => (
  <div aria-hidden="true" className="select-none space-y-2.5">
    {FILLED.map((base, row) => {
      // Shift the pattern per sheet so two sheets side by side don't match.
      const filled = base < 0 ? base : (base + startAt * 2 + row * (startAt % 3)) % 5;
      return (
      <div key={row} className="flex items-center gap-2.5">
        <span className="w-6 text-right text-xs tabular-nums text-white/50">{startAt + row}</span>
        {LETTERS.map((letter, i) => (
          <span
            key={letter}
            className={
              "flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-semibold " +
              (i === filled ? "border-white bg-white text-[hsl(222_54%_14%)]" : "border-white/35 text-white/55")
            }
          >
            {letter}
          </span>
        ))}
      </div>
      );
    })}
  </div>
);

export default AnswerSheet;
