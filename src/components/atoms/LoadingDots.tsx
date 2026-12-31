import { cn } from "@/lib/utils";

const DOTS = ["dot-1", "dot-2", "dot-3"] as const;

interface LoadingDotsProps {
  className?: string;
  label?: string;
}

export function LoadingDots({ className, label }: LoadingDotsProps) {
  return (
    <span className={cn("loading-dots", className)} role="status" aria-label={label}>
      {DOTS.map((id) => (
        <span key={id} />
      ))}
    </span>
  );
}
