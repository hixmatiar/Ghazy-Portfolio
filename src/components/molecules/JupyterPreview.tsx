import { SkeletonBar } from "@/components/atoms/SkeletonBar";
import { NotebookBar } from "./NotebookBar";

type JupyterPreviewVariant = "role" | "card" | "hero";

interface JupyterPreviewProps {
  icon: string;
  iconAlt: string;
  label: string;
  code: string;
  variant: JupyterPreviewVariant;
}

export function JupyterPreview({
  icon,
  iconAlt,
  label,
  code,
  variant,
}: JupyterPreviewProps) {
  const isHero = variant === "hero";
  const wrapper =
    variant === "hero"
      ? "w-full h-auto bg-white mt-6 overflow-hidden rounded-2xl"
      : variant === "card"
        ? "w-full h-full bg-white mt-4 md:mt-12 overflow-hidden rounded-t-2xl z-20"
        : "w-full h-full bg-white mt-6 overflow-hidden rounded-tl-2xl";
  const content = isHero
    ? "pl-10 pt-4 w-full h-auto aspect-[4/2] md:aspect-[6/2]"
    : "pl-10 pt-4";
  const barSpacing = isHero ? "mt-3" : "mt-2";

  return (
    <div className={wrapper}>
      <NotebookBar
        icon={icon}
        iconAlt={iconAlt}
        label={label}
        tone="jupyter"
        variant={isHero ? "hero" : "card"}
      />
      <div className={content}>
        <p className={isHero ? "text-xs md:text-sm" : "text-xs text-black"}>
          <code>{code}</code>
        </p>
        <SkeletonBar className={`w-3/4 bg-gray-200 ${barSpacing}`} />
        <SkeletonBar className={`w-5/6 bg-gray-200 ${barSpacing}`} />
        <SkeletonBar className={`w-7/12 bg-gray-200 ${barSpacing}`} />
      </div>
    </div>
  );
}
