"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  type CSSProperties,
} from "react";
import { cn } from "@/lib/utils";

type SignalTypeProps = {
  /** Text to light up. Rendered character by character. */
  text: string;
  className?: string;
  /** "dim" runs the tube at low output, like a second line of the same sign. */
  intensity?: "bright" | "dim";
  /** Seconds to wait before the sign starts flickering on. */
  delay?: number;
};

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** Deterministic per-character noise so SSR and client agree on timings. */
function noise(seed: number) {
  const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export default function SignalType({
  text,
  className,
  intensity = "bright",
  delay = 0,
}: SignalTypeProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Only hide the letters once JS is live, so the headline still reads
    // normally if the script never hydrates.
    el.dataset.ready = "true";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.dataset.lit = "true";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.lit = "true";
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      data-intensity={intensity}
      className={cn("signal-type", className)}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((char, index) => {
          const onDelay = delay + noise(index) * 0.75;
          const buzzDelay = -(noise(index + 17) * 6);
          const buzzDuration = 3.6 + noise(index + 31) * 3.4;

          return (
            <span
              key={`${char}-${index}`}
              aria-hidden="true"
              className="signal-char"
              style={
                {
                  "--on-delay": `${onDelay.toFixed(2)}s`,
                  "--buzz-delay": `${buzzDelay.toFixed(2)}s`,
                  "--buzz-duration": `${buzzDuration.toFixed(2)}s`,
                } as CSSProperties
              }
            >
              {char === " " ? "\u00A0" : char}
            </span>
          );
        })}
      </span>
    </span>
  );
}
