"use client";

import { useEffect, useRef, useState } from "react";

type AnimatedCounterProps = {
  value: number;
  label: string;
  prefix?: string;
  suffix?: string;
};

export function AnimatedCounter({
  value,
  label,
  prefix = "",
  suffix = ""
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        let frame = 0;
        const totalFrames = 40;
        const animate = () => {
          frame += 1;
          const progress = frame / totalFrames;
          const nextValue = Math.round(value * progress);
          setDisplayValue(nextValue);
          if (frame < totalFrames) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.45 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="rounded-3xl border border-border/70 bg-white/6 p-6 backdrop-blur-xl"
    >
      <div className="font-display text-4xl font-semibold text-text">
        {prefix}
        {displayValue}
        {suffix}
      </div>
      <p className="mt-2 text-sm text-muted">{label}</p>
    </div>
  );
}
