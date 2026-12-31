import { cn } from "@/lib/utils";

interface SkeletonBarProps {
  className?: string;
}

export function SkeletonBar({ className }: SkeletonBarProps) {
  return <div className={cn("h-3 rounded-full", className)} />;
}
