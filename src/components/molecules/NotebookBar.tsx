import { SkeletonBar } from "@/components/atoms/SkeletonBar";
import { SmartImage } from "@/components/atoms/SmartImage";
import { cn } from "@/lib/utils";

type NotebookTone = "jupyter" | "tableau";
type NotebookVariant = "card" | "hero";

const BAR_WIDTHS: Record<NotebookTone, readonly string[]> = {
  jupyter: ["w-[7em]", "w-[5em]", "w-[2em]"],
  tableau: ["w-[4em]", "w-[2em]", "w-[6em]"],
};

interface NotebookBarProps {
  icon: string;
  iconAlt: string;
  label: string;
  tone: NotebookTone;
  variant: NotebookVariant;
}

export function NotebookBar({
  icon,
  iconAlt,
  label,
  tone,
  variant,
}: NotebookBarProps) {
  const isHero = variant === "hero";
  const background = tone === "tableau" && !isHero ? "bg-amber-200" : "bg-orange-200";

  return (
    <div
      className={cn(
        "flex justify-start items-center overflow-hidden w-full px-4",
        isHero ? "h-10 md:h-12 gap-3 md:gap-5" : "h-10 gap-3",
        background,
      )}
    >
      <div className="w-[20px] h-[20px] md:w-[24px] md:h-[24px] relative">
        <SmartImage src={icon} alt={iconAlt} fill />
      </div>
      <span className={isHero ? "text-xs md:text-lg" : "text-xs"}>{label}</span>
      {BAR_WIDTHS[tone].map((width) => (
        <SkeletonBar key={width} className={cn(width, "bg-gray-100")} />
      ))}
    </div>
  );
}
