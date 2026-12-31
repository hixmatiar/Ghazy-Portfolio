import { CaretLineUp } from "@phosphor-icons/react";
import { useEffect, useState } from "react";

interface ScrollToTopProps {
  label: string;
}

export function ScrollToTop({ label }: ScrollToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 1000);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollUp = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full h-fit justify-center fixed z-10 bottom-5 lg:bottom-4 flex cursor-pointer">
      {visible && (
        <button
          type="button"
          data-testid="scroll-to-top"
          aria-label={label}
          onClick={scrollUp}
          className="w-fit h-fit p-3 rounded-full bg-accent-navy"
        >
          <CaretLineUp className="text-vanilla w-4 h-4 lg:w-6 lg:h-6" weight="bold" />
        </button>
      )}
    </div>
  );
}
