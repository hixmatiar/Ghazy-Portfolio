import type { ReactNode } from "react";
import { ScrollFloat } from "@/components/animations/ScrollFloat";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { cn } from "@/lib/utils";

type OverviewVariant = "skill" | "project";

interface OverviewProps {
  variant: OverviewVariant;
  label: string;
  titleClassName: string;
  paragraphs: readonly string[];
  children?: ReactNode;
}

export function Overview({
  variant,
  label,
  titleClassName,
  paragraphs,
  children,
}: OverviewProps) {
  return (
    <>
      <div
        className={cn(
          "font-zain text-[2em] md:text-[3.5em] xl:text-[5.5em] md:text-center",
          variant === "skill" ? "pt-12 md:pt-24" : "pt-6 md:pt-8",
          titleClassName,
        )}
      >
        <ScrollFloat
          animationDuration={1}
          ease="back.inOut(2)"
          scrollStart="center bottom+=50%"
          scrollEnd="bottom bottom-=40%"
          stagger={0.03}
        >
          {label}
        </ScrollFloat>
      </div>
      <div className="w-full h-fit flex flex-wrap justify-center mt-[-32px]">
        {paragraphs.map((paragraph, index) => (
          <div
            key={paragraph}
            className={cn(
              "w-full max-w-[500px] md:max-w-[800px] h-fit text-justify text-sm/6 lg:text-lg/8",
              index > 0 && "mt-[-16px]",
            )}
          >
            <ScrollReveal
              baseOpacity={0}
              enableBlur
              baseRotation={5}
              blurStrength={15}
            >
              {paragraph}
            </ScrollReveal>
            {index === paragraphs.length - 1 ? children : null}
          </div>
        ))}
      </div>
    </>
  );
}
