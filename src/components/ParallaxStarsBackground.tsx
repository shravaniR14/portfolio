"use client";

import React, { useMemo } from "react";

export interface ParallaxStarsBackgroundProps {
  title?: string;
  children?: React.ReactNode;
  className?: string;
  speed?: number;
  ambient?: boolean;
}

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function generateBoxShadows(count: number, seed: number, accentRatio = 0.22) {
  const rand = createSeededRandom(seed);
  const shadows: string[] = [];

  for (let i = 0; i < count; i++) {
    const x = Math.floor(rand() * 2000);
    const y = Math.floor(rand() * 2000);
    const isEmerald = rand() < accentRatio;
    const color = isEmerald
      ? "rgba(61, 220, 151, 0.75)"
      : "rgba(255, 255, 255, 0.7)";
    shadows.push(`${x}px ${y}px ${color}`);
  }

  return shadows.join(", ");
}

export function ParallaxStarsBackground({
  title,
  children,
  className = "",
  speed = 1,
  ambient = false,
}: ParallaxStarsBackgroundProps) {
  const shadowsSmall = useMemo(() => generateBoxShadows(450, 101, 0.2), []);
  const shadowsMedium = useMemo(() => generateBoxShadows(140, 202, 0.25), []);
  const shadowsBig = useMemo(() => generateBoxShadows(65, 303, 0.35), []);

  const safeSpeed = speed > 0 ? speed : 1;

  return (
    <div
      aria-hidden={ambient || undefined}
      className={`${
        ambient
          ? "pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0b0f0e]"
          : "relative h-screen w-full overflow-hidden bg-[#0b0f0e]"
      } ${className}`}
    >
      <style>{`
        .bg-radial-emerald-space {
          background: radial-gradient(
            ellipse at bottom,
            rgba(61, 220, 151, 0.08) 0%,
            rgba(17, 26, 22, 0.45) 38%,
            #0b0f0e 78%
          );
        }

        @keyframes animStar {
          from {
            transform: translateY(0px);
          }
          to {
            transform: translateY(-2000px);
          }
        }

        .star-layer-animate {
          animation-name: animStar;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .star-layer-animate {
            animation: none;
          }
        }
      `}</style>

      {/* Dark-Emerald Radial Atmosphere */}
      <div className="bg-radial-emerald-space absolute inset-0 z-0" />

      {/* Stars Layer 1 (Small, fastest) */}
      <div
        className="star-layer-animate absolute left-0 top-0 z-10 h-[1px] w-[1px] bg-transparent opacity-65"
        style={{
          boxShadow: shadowsSmall,
          animationDuration: `${50 / safeSpeed}s`,
        }}
      >
        <div
          className="absolute top-[2000px] h-[1px] w-[1px] bg-transparent"
          style={{ boxShadow: shadowsSmall }}
        />
      </div>

      {/* Stars Layer 2 (Medium) */}
      <div
        className="star-layer-animate absolute left-0 top-0 z-10 h-[2px] w-[2px] bg-transparent opacity-55"
        style={{
          boxShadow: shadowsMedium,
          animationDuration: `${100 / safeSpeed}s`,
        }}
      >
        <div
          className="absolute top-[2000px] h-[2px] w-[2px] bg-transparent"
          style={{ boxShadow: shadowsMedium }}
        />
      </div>

      {/* Stars Layer 3 (Large, slowest) */}
      <div
        className="star-layer-animate absolute left-0 top-0 z-10 h-[3px] w-[3px] rounded-full bg-transparent opacity-45"
        style={{
          boxShadow: shadowsBig,
          animationDuration: `${150 / safeSpeed}s`,
        }}
      >
        <div
          className="absolute top-[2000px] h-[3px] w-[3px] rounded-full bg-transparent"
          style={{ boxShadow: shadowsBig }}
        />
      </div>

      {/* Optional Centered Title & Children for standalone usage */}
      {!ambient && (title || children) && (
        <div className="relative z-20 flex h-full flex-col items-center justify-center px-4 text-center">
          {title && (
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-light leading-tight tracking-[0.25em] text-white md:text-5xl">
              {title.split("\n").map((line, i, arr) => (
                <React.Fragment key={i}>
                  <span className="bg-gradient-to-b from-white to-[#3ddc97] bg-clip-text text-transparent">
                    {line}
                  </span>
                  {i < arr.length - 1 && <br />}
                </React.Fragment>
              ))}
            </h1>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      )}
    </div>
  );
}

export default ParallaxStarsBackground;
