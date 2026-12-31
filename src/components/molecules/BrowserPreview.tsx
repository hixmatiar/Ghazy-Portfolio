import { BrowserBar } from "./BrowserBar";

type BrowserPreviewVariant = "role" | "hero";

const PILLARS = ["pillar-1", "pillar-2", "pillar-3"] as const;

interface BrowserPreviewProps {
  title: string;
  variant: BrowserPreviewVariant;
}

export function BrowserPreview({ title, variant }: BrowserPreviewProps) {
  if (variant === "role") {
    return (
      <div className="w-full h-full bg-white mt-6 overflow-hidden rounded-tl-2xl">
        <BrowserBar />
      </div>
    );
  }

  return (
    <div className="w-full h-auto bg-white mt-6 overflow-hidden rounded-2xl">
      <BrowserBar />
      <div className="flex justify-center items-start pt-20 w-full h-auto aspect-[4/2] md:aspect-[6/2]">
        <div className="w-4/12 h-fit hidden lg:block">
          <h1 className="text-gray-200 text-7xl text-center">{title}</h1>
          <div className="w-full h-8 rounded-full bg-gray-200 mt-12"></div>
          <div className="w-full h-fit flex justify-center gap-4 mt-6">
            {PILLARS.map((id) => (
              <span key={id} className="w-10 h-10 bg-gray-200 rounded-full"></span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
