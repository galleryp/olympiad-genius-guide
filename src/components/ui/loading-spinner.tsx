import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const LoadingSpinner = ({ size = "md", className }: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-3",
    lg: "w-12 h-12 border-4",
  };

  return (
    <div
      className={cn(
        "rounded-full border-primary/30 border-t-primary animate-spin",
        sizeClasses[size],
        className
      )}
    />
  );
};

export const LoadingPage = ({ message = "Loading..." }: { message?: string }) => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="flex flex-col items-center gap-4">
      <LoadingSpinner size="lg" />
      <p className="text-muted-foreground animate-pulse">{message}</p>
    </div>
  </div>
);

export const LoadingCard = () => (
  <div className="p-6 rounded-lg border border-border bg-card animate-pulse">
    <div className="h-4 bg-muted rounded w-3/4 mb-4" />
    <div className="h-3 bg-muted rounded w-1/2 mb-2" />
    <div className="h-3 bg-muted rounded w-2/3" />
  </div>
);
