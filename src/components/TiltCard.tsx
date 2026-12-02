interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}

/** Previously a 3D tilt effect. Now a plain wrapper so existing layouts keep working. */
export default function TiltCard({ children, className = "" }: TiltCardProps) {
  return <div className={className}>{children}</div>;
}
