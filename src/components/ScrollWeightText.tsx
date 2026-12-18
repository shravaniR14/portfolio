"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollWeightTextProps {
  children: React.ReactNode;
  className?: string;
  as?: "h2" | "h3" | "p" | "span";
  minWeight?: number;
  maxWeight?: number;
}

export function ScrollWeightText({
  children,
  className = "",
  as = "h2",
  minWeight = 300,
  maxWeight = 800,
}: ScrollWeightTextProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [weight, setWeight] = useState(minWeight);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const raf = window.requestAnimationFrame(() => setWeight(maxWeight));
      return () => window.cancelAnimationFrame(raf);
    }

    const container = el.closest("section, footer") ?? el;
    let rafId = 0;

    const updateWeight = () => {
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Progress 0 when section top enters 88% of viewport; 1 as user scrolls through section
      const startY = vh * 0.88;
      const travel = Math.max(260, Math.min(rect.height * 0.55, vh * 0.72));
      const rawProgress = (startY - rect.top) / travel;
      const clamped = Math.min(1, Math.max(0, rawProgress));
      const nextWeight = Math.round(
        minWeight + clamped * (maxWeight - minWeight)
      );

      setWeight((prev) => (prev === nextWeight ? prev : nextWeight));
    };

    const onScrollOrResize = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateWeight();
      });
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    onScrollOrResize();

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [minWeight, maxWeight]);

  const Component = as;

  return (
    <Component
      ref={ref as React.RefObject<never>}
      style={{
        fontWeight: weight,
        fontVariationSettings: `'wght' ${weight}`,
      }}
      className={`transition-[font-weight] duration-100 ease-out ${className}`}
    >
      {children}
    </Component>
  );
}
