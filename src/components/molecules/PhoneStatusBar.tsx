import { BatteryHigh, CellSignalHigh } from "@phosphor-icons/react";

type PhoneStatusBarVariant = "card" | "detail";

interface PhoneStatusBarProps {
  time: string;
  variant: PhoneStatusBarVariant;
}

export function PhoneStatusBar({ time, variant }: PhoneStatusBarProps) {
  const isCard = variant === "card";

  return (
    <div className="text-black w-full h-12 flex mb-2">
      <span className={`h-full w-[32.5%] flex items-end px-6 ${isCard ? "pb-1" : "pb-0.5"}`}>
        <p className={isCard ? "text-md" : "text-lg"}>{time}</p>
      </span>
      <span className="h-full w-[35%] flex items-end">
        <div className="w-full h-8 bg-black rounded-full"></div>
      </span>
      <span className="h-full w-[32.5%] flex justify-end items-end px-6 gap-1 pb-0.5">
        <CellSignalHigh size={32} weight="bold" />
        <BatteryHigh size={32} weight="fill" />
      </span>
    </div>
  );
}
