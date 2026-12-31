import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { withOccurrenceIds } from "@/lib/text";

type Direction = "top" | "bottom";

interface BlurTextProps {
  text?: string;
  delay?: number;
  className?: string;
  direction?: Direction;
  threshold?: number;
  rootMargin?: string;
  stepDuration?: number;
  onAnimationComplete?: () => void;
}

export function BlurText({
  text = "",
  delay = 200,
  className = "",
  direction = "top",
  threshold = 0.1,
  rootMargin = "0px",
  stepDuration = 0.35,
  onAnimationComplete,
}: BlurTextProps) {
  const elements = useMemo(() => withOccurrenceIds(text.split(" ")), [text]);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  const from = useMemo<gsap.TweenVars>(
    () =>
      direction === "top"
        ? { filter: "blur(10px)", opacity: 0, y: -50 }
        : { filter: "blur(10px)", opacity: 0, y: 50 },
    [direction],
  );

  const steps = useMemo<gsap.TweenVars[]>(
    () => [
      {
        filter: "blur(5px)",
        opacity: 0.5,
        y: direction === "top" ? 5 : -5,
      },
      { filter: "blur(0px)", opacity: 1, y: 0 },
    ],
    [direction],
  );

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      gsap.set(el.querySelectorAll("span.inline-block"), from);
    }, el);

    return () => ctx.revert();
  }, [from, elements]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.unobserve(el);
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  useEffect(() => {
    if (!inView) return;
    const el = ref.current;
    if (!el) return;

    const spans = el.querySelectorAll<HTMLElement>("span.inline-block");

    const ctx = gsap.context(() => {
      spans.forEach((span, position) => {
        const timeline = gsap.timeline({
          delay: (position * delay) / 1000,
          onComplete:
            position === spans.length - 1 ? onAnimationComplete : undefined,
        });

        steps.forEach((step) => {
          timeline.to(span, { ...step, duration: stepDuration, ease: "none" });
        });
      });
    }, el);

    return () => ctx.revert();
  }, [inView, delay, steps, stepDuration, onAnimationComplete, elements]);

  return (
    <p ref={ref} className={`blur-text ${className} flex flex-wrap`}>
      {elements.map((segment) => (
        <span
          className="inline-block will-change-[transform,filter,opacity]"
          key={segment.id}
        >
          {segment.value === " " ? "\u00A0" : segment.value}
          {segment.id !== elements[elements.length - 1]?.id && "\u00A0"}
        </span>
      ))}
    </p>
  );
}
