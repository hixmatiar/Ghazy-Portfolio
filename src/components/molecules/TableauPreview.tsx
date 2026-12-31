import { SkeletonBar } from "@/components/atoms/SkeletonBar";
import { NotebookBar } from "./NotebookBar";

type TableauPreviewVariant = "role" | "card" | "hero";

interface TableauPreviewProps {
  icon: string;
  iconAlt: string;
  label: string;
  variant: TableauPreviewVariant;
}

export function TableauPreview({
  icon,
  iconAlt,
  label,
  variant,
}: TableauPreviewProps) {
  const isHero = variant === "hero";
  const wrapper =
    variant === "hero"
      ? "w-full h-auto bg-white mt-6 overflow-hidden rounded-2xl"
      : variant === "card"
        ? "w-full h-full bg-white mt-4 md:mt-12 overflow-hidden rounded-t-2xl"
        : "w-full h-full bg-white mt-6 overflow-hidden rounded-tl-2xl";
  const content = isHero
    ? "w-full h-full flex aspect-[4/2] md:aspect-[6/2]"
    : "w-full h-full flex";
  const firstBar = isHero ? "w-[7em] lg:w-[14em] bg-white mt-3" : "w-[7em] bg-white mt-3";

  return (
    <div className={wrapper}>
      <NotebookBar
        icon={icon}
        iconAlt={iconAlt}
        label={label}
        tone="tableau"
        variant={isHero ? "hero" : "card"}
      />
      <div className={content}>
        <span className="w-fit px-2 bg-amber-100 h-full">
          <SkeletonBar className={firstBar} />
          <SkeletonBar className="w-3/4 bg-white mt-6" />
          <SkeletonBar className="w-7/12 bg-white mt-2" />
          <SkeletonBar className="w-10/12 bg-white mt-2" />
        </span>
      </div>
    </div>
  );
}
