import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  /** stagger between letters */
  stagger?: number;
  /** delay before animation starts */
  delay?: number;
  /** play once or every time it enters viewport */
  once?: boolean;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
}

const container: Variants = {
  hidden: {},
  visible: (custom: { stagger: number; delay: number }) => ({
    transition: {
      staggerChildren: custom.stagger,
      delayChildren: custom.delay,
    },
  }),
};

const child: Variants = {
  hidden: { opacity: 0, y: 24, filter: "blur(8px)", scale: 0.85 },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    scale: 1,
    transition: { duration: 0.55, ease: [0.34, 1.56, 0.64, 1] as const },
  },
};

/**
 * AnimatedText — letter-by-letter pop-in with blur unfurl.
 * Use for hero headlines and section titles for that "kinetic" feel.
 */
export const AnimatedText = ({
  text,
  className,
  stagger = 0.035,
  delay = 0,
  once = true,
  as: Tag = "span",
}: AnimatedTextProps) => {
  const words = text.split(" ");
  const MotionTag = motion[Tag] as typeof motion.span;

  return (
    <MotionTag
      className={cn("inline-block", className)}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-50px" }}
      custom={{ stagger, delay }}
      aria-label={text}
    >
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap">
          {word.split("").map((char, ci) => (
            <motion.span key={ci} variants={child} className="inline-block">
              {char}
            </motion.span>
          ))}
          {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </MotionTag>
  );
};

export default AnimatedText;
