import "swiper/css";
import "swiper/css/pagination";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { withOccurrenceIds } from "@/lib/text";
import { cn } from "@/lib/utils";
import { Card, type ProjectCardProps } from "./Card";

export type CardCarouselItem = Omit<ProjectCardProps, "variant"> & {
  slideClassName: string;
};

interface CardCarouselProps {
  items: readonly CardCarouselItem[];
  delay: number;
  centeredSlides?: boolean;
  onSwiper?: (swiper: SwiperType) => void;
}

export function CardCarousel({
  items,
  delay,
  centeredSlides = false,
  onSwiper,
}: CardCarouselProps) {
  const repeated =
    items.length >= 2 && items.length <= 4 ? [...items, ...items] : [...items];

  return (
    <Swiper
      loop
      centeredSlides={centeredSlides}
      slidesPerView={1}
      spaceBetween={20}
      autoplay={{ delay, disableOnInteraction: false }}
      modules={[Autoplay]}
      breakpoints={{ 1280: { slidesPerView: 2 } }}
      onSwiper={onSwiper}
      className="w-full h-[16em] md:h-[24em] text-black"
    >
      {withOccurrenceIds(repeated.map((item) => item.to)).map((segment, index) => {
        const { slideClassName, ...card } = repeated[index];
        return (
          <SwiperSlide
            key={segment.id}
            className={cn("bg-gradient-to-b rounded-3xl pt-6", slideClassName)}
          >
            <Card variant="project" {...card} />
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
}
