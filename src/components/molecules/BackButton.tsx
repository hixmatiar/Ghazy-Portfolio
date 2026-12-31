import { ArrowLeft } from "@phosphor-icons/react";
import { Link } from "react-router";
import { AnimatedContent } from "@/components/animations/AnimatedContent";
import { Button } from "@/components/ui/button";

interface BackButtonProps {
  label: string;
}

export function BackButton({ label }: BackButtonProps) {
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
      <div className="w-full h-fit flex justify-center mt-12">
        <Button
          asChild
          variant="unstyled"
          className="w-fit h-fit px-4 py-2 rounded-full flex gap-2 border-2 border-black items-center text-xs cursor-pointer"
        >
          <Link to="/">
            <span>
              <ArrowLeft size={20} color="black" />
            </span>
            {label}
          </Link>
        </Button>
      </div>
    </AnimatedContent>
  );
}
