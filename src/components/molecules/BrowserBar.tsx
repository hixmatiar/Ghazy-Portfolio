import { X } from "@phosphor-icons/react";
import { SkeletonBar } from "@/components/atoms/SkeletonBar";

export function BrowserBar() {
  return (
    <div className="flex justify-start items-center overflow-hidden w-full h-10 gap-2 px-4 bg-gray-200">
      <span className="w-3 h-3 bg-rose-400 rounded-full"></span>
      <span className="w-3 h-3 bg-yellow-400 rounded-full"></span>
      <span className="w-3 h-3 bg-green-400 rounded-full"></span>
      <div className="bg-gray-300 w-[7em] h-10 ml-2 flex items-center px-3 gap-2">
        <SkeletonBar className="w-full bg-gray-100" />
        <span>
          <X size={16} color="white" weight="bold" />
        </span>
      </div>
    </div>
  );
}
