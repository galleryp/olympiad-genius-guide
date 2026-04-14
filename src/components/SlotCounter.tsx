import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface SlotCounterProps {
  target: number;
  duration?: number;
  suffix?: string;
  className?: string;
}

const DIGIT_HEIGHT = 44;
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function SlotDigit({ digit, delay }: { digit: string; delay: number }) {
  const numericDigit = parseInt(digit);
  if (isNaN(numericDigit)) {
    return <span className="inline-block">{digit}</span>;
  }

  // Spin through all digits multiple times then land on target
  const totalSpins = 2; // full cycles before landing
  const finalOffset = -(totalSpins * 10 + numericDigit) * DIGIT_HEIGHT;

  return (
    <div
      className="inline-block overflow-hidden relative"
      style={{ height: DIGIT_HEIGHT, width: "0.6em" }}
    >
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: finalOffset }}
        transition={{
          duration: 1.2 + delay * 0.15,
          delay: delay * 0.08,
          ease: [0.15, 0.85, 0.35, 1],
        }}
        className="flex flex-col items-center"
      >
        {/* Render multiple cycles + final landing */}
        {Array.from({ length: totalSpins * 10 + numericDigit + 1 }, (_, i) => (
          <div
            key={i}
            className="flex items-center justify-center shrink-0"
            style={{ height: DIGIT_HEIGHT }}
          >
            {DIGITS[i % 10]}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default function SlotCounter({
  target,
  duration = 1.5,
  suffix = "+",
  className = "",
}: SlotCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    if (isInView) setTriggered(true);
  }, [isInView]);

  const formatted = target.toLocaleString();
  const chars = formatted.split("");

  return (
    <div ref={ref} className={`inline-flex items-center ${className}`}>
      {triggered ? (
        <>
          {chars.map((char, i) => (
            <SlotDigit key={`${i}-${char}`} digit={char} delay={i} />
          ))}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            {suffix}
          </motion.span>
        </>
      ) : (
        <span className="opacity-0">{formatted}{suffix}</span>
      )}
    </div>
  );
}
