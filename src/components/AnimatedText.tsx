import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string;
  className?: string;
  stagger?: number;
  delay?: number;
  once?: boolean;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span";
}

/** Previously animated letter by letter. Now renders the text directly. */
export default function AnimatedText({ text, className, as: Tag = "span" }: AnimatedTextProps) {
  return <Tag className={cn(className)}>{text}</Tag>;
}
