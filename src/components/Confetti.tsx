import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

interface ConfettiProps {
  show: boolean;
  count?: number;
}

const COLORS = [
  "hsl(270 100% 72%)",
  "hsl(330 100% 65%)",
  "hsl(190 100% 55%)",
  "hsl(150 100% 60%)",
  "hsl(42 100% 60%)",
];

/** Lightweight burst-confetti for correct answers (no library). */
const Confetti = ({ show, count = 24 }: ConfettiProps) => {
  const [pieces, setPieces] = useState<Array<{ id: number; x: number; rot: number; color: string; delay: number }>>([]);

  useEffect(() => {
    if (show) {
      setPieces(
        Array.from({ length: count }, (_, i) => ({
          id: Date.now() + i,
          x: (Math.random() - 0.5) * 600,
          rot: Math.random() * 720 - 360,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          delay: Math.random() * 0.15,
        }))
      );
    }
  }, [show, count]);

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden flex items-center justify-center">
      <AnimatePresence>
        {show &&
          pieces.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 0 }}
              animate={{ opacity: 0, x: p.x, y: 600, rotate: p.rot, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.6, delay: p.delay, ease: [0.4, 0, 0.2, 1] }}
              className="absolute w-2.5 h-3.5 rounded-sm"
              style={{ background: p.color, boxShadow: `0 0 12px ${p.color}` }}
            />
          ))}
      </AnimatePresence>
    </div>
  );
};

export default Confetti;
