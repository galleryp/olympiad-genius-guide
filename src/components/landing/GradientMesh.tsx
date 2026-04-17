import { motion } from "framer-motion";

interface Props {
  intensity?: "subtle" | "vivid";
  className?: string;
}

/**
 * Animated gradient mesh background. Sits behind content (z-index handled by parent).
 * Uses big blurred blobs that slowly drift to create a living, playful feel
 * without the cost of canvas-based effects.
 */
export default function GradientMesh({ intensity = "vivid", className = "" }: Props) {
  const opacityFactor = intensity === "subtle" ? 0.5 : 1;

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      {/* Base mesh */}
      <div className="absolute inset-0 gradient-mesh" />

      {/* Drifting blobs */}
      <motion.div
        className="absolute -top-40 -left-40 w-[42rem] h-[42rem] rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(circle, hsl(268 92% 62% / ${0.35 * opacityFactor}), transparent 70%)`,
        }}
        animate={{ x: [0, 80, -40, 0], y: [0, 60, -20, 0] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/2 -right-40 w-[38rem] h-[38rem] rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(circle, hsl(320 95% 65% / ${0.32 * opacityFactor}), transparent 70%)`,
        }}
        animate={{ x: [0, -60, 30, 0], y: [0, -50, 40, 0] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-40 left-1/4 w-[36rem] h-[36rem] rounded-full blur-[120px]"
        style={{
          background: `radial-gradient(circle, hsl(195 95% 55% / ${0.28 * opacityFactor}), transparent 70%)`,
        }}
        animate={{ x: [0, 50, -30, 0], y: [0, -40, 30, 0] }}
        transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/4 left-1/2 w-[28rem] h-[28rem] rounded-full blur-[100px]"
        style={{
          background: `radial-gradient(circle, hsl(25 95% 62% / ${0.22 * opacityFactor}), transparent 70%)`,
        }}
        animate={{ x: [0, -40, 20, 0], y: [0, 30, -20, 0] }}
        transition={{ duration: 36, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
