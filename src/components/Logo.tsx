import { cn } from "@/lib/utils";

/** Wordmark with a filled answer-sheet bubble. */
export const Logo = ({ className }: { className?: string }) => (
  <span className={cn("inline-flex items-center gap-2 font-extrabold tracking-tight text-foreground", className)}>
    <svg viewBox="0 0 24 24" className="h-[1.15em] w-[1.15em]" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="12" cy="12" r="5.5" className="fill-primary" />
    </svg>
    <span>OlympiadOS</span>
  </span>
);

export default Logo;
