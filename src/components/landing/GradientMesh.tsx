interface Props {
  intensity?: "subtle" | "vivid";
  className?: string;
}

/** The animated backdrop was retired with the redesign. Kept as a no-op so existing imports still resolve. */
export default function GradientMesh(_props: Props) {
  return null;
}
