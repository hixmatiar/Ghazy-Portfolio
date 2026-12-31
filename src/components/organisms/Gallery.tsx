import type { GalleryItem } from "@/core/types";
import { AnimatedContent } from "@/components/animations/AnimatedContent";
import { Card } from "./Card";

type GalleryProps =
  | { items: readonly GalleryItem[]; shape: "video" }
  | { items: readonly GalleryItem[]; shape: "phone"; phoneTime: string };

export function Gallery(props: GalleryProps) {
  const { items } = props;

  return (
    <AnimatedContent
      distance={50}
      direction="vertical"
      reverse={false}
      duration={1.2}
      initialOpacity={0.2}
      animateOpacity
      scale={1.1}
      threshold={0.2}
      delay={0.3}
    >
      {props.shape === "phone" ? (
        <div className="flex-wrap justify-center w-full h-full mt-8 md:mt-16 gap-16 flex">
          {items.map((item) => (
            <Card
              key={item.src}
              variant="media"
              shape="phone"
              image={item.src}
              alt={item.alt}
              time={props.phoneTime}
            />
          ))}
        </div>
      ) : (
        <div className="w-full h-fit md:flex gap-4 mt-12 md:mt-24">
          {items.map((item, index) => (
            <Card
              key={item.src}
              variant="media"
              shape="video"
              image={item.src}
              alt={item.alt}
              className={index > 0 ? "mt-6 md:mt-0" : undefined}
            />
          ))}
        </div>
      )}
    </AnimatedContent>
  );
}
