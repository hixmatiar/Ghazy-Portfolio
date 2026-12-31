import type { ImgHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface SmartImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "alt"> {
  alt: string;
  fill?: boolean;
}

export function SmartImage({ alt, fill = false, className, ...props }: SmartImageProps) {
  return (
    <img
      alt={alt}
      className={cn(fill && "absolute inset-0 h-full w-full", className)}
      {...props}
    />
  );
}
