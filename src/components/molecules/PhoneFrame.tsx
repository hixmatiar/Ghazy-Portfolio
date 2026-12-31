import { SmartImage } from "@/components/atoms/SmartImage";
import { PhoneStatusBar } from "./PhoneStatusBar";

type PhoneFrameVariant = "card" | "detail";

interface PhoneFrameProps {
  image: string;
  imageAlt: string;
  time: string;
  variant: PhoneFrameVariant;
}

export function PhoneFrame({ image, imageAlt, time, variant }: PhoneFrameProps) {
  if (variant === "card") {
    return (
      <div className="flex justify-center w-full h-full">
        <div className="w-full h-full bg-white mt-4 md:mt-12 max-w-[380px] border-black rounded-[64px] overflow-hidden border-6">
          <PhoneStatusBar time={time} variant="card" />
          <SmartImage src={image} alt={imageAlt} width={380} height={600} className="z-20" />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-auto aspect-[9/16] bg-white max-w-[380px] border-black rounded-[64px] overflow-hidden border-6 shadow-2xl">
      <PhoneStatusBar time={time} variant="detail" />
      <div className="w-full h-full relative">
        <SmartImage src={image} alt={imageAlt} fill />
      </div>
    </div>
  );
}
