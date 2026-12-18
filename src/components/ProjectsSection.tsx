"use client";

import { Reveal } from "@/components/Reveal";
import { ScrollWeightText } from "@/components/ScrollWeightText";
import type { ProjectItem } from "@/types/portfolio";
import { ChevronLeft, ChevronRight, ExternalLink, Sparkles } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { SiGithub } from "react-icons/si";

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

function ProjectCard({
  project,
  index,
  total,
}: {
  project: ProjectItem;
  index: number;
  total: number;
}) {
  const slides =
    project.images && project.images.length > 0
      ? project.images
      : [project.image_url || "/images/project-wall-crack.png"];

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stackScale, setStackScale] = useState(1);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const hasMultiple = slides.length > 1;
  const numberLabel =
    project.number_label || String(index + 1).padStart(2, "0");
  const metricLabel = project.metric_badge || "90%+ Accuracy";
  const stickyTop = 96 + index * 20;

  const bullets = project.description
    .split("\n")
    .map((line) => line.replace(/^[•\-]\s*/, "").trim())
    .filter(Boolean);

  const techTags = project.tech_stack
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const goPrev = useCallback(() => {
    setActiveSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  }, [slides.length]);

  const goNext = useCallback(() => {
    setActiveSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, [slides.length]);

  useEffect(() => {
    if (!hasMultiple || paused) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      goNext();
    }, 2000);

    return () => window.clearInterval(timer);
  }, [hasMultiple, paused, goNext]);

  // Subtle depth scale-down as subsequent cards slide over this sticky card
  useEffect(() => {
    if (index === total - 1) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;
    const updateScale = () => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const distancePastSticky = Math.max(0, stickyTop - rect.top);
      const progress = Math.min(1, distancePastSticky / 420);
      const nextScale = 1 - progress * (0.045 - index * 0.005);
      setStackScale(Number(nextScale.toFixed(4)));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateScale();
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateScale();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [index, total, stickyTop]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!hasMultiple || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 36) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <div
      ref={cardRef}
      style={{
        top: `${stickyTop}px`,
        zIndex: index + 1,
        transform: `scale(${stackScale})`,
      }}
      className="sticky origin-top transition-transform duration-150 ease-out will-change-transform"
    >
      <article className="group grid grid-cols-1 items-center gap-7 rounded-[24px] border border-[#26322e] bg-[#111a16] p-6 shadow-[0_-18px_45px_-18px_rgba(0,0,0,0.85),0_20px_50px_-24px_rgba(61,220,151,0.18)] transition-colors duration-300 hover:border-[#3ddc97]/45 sm:p-8 lg:grid-cols-12 lg:gap-8">
        {/* Left: 16:9 Right-Scrolling Auto-Carousel (2s interval) */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#0b0f0e] lg:col-span-6"
        >
          <div
            className="flex h-full w-full transition-transform duration-700 ease-out will-change-transform"
            style={{
              transform: `translateX(-${(slides.length - 1 - activeSlide) * 100}%)`,
            }}
          >
            {[...slides].reverse().map((src, revIdx) => {
              const originalIdx = slides.length - 1 - revIdx;
              return (
                <div
                  key={`${src}-${originalIdx}`}
                  className="relative h-full w-full shrink-0"
                >
                  <Image
                    src={src}
                    alt={`${project.title} screenshot ${originalIdx + 1}`}
                    fill
                    className="object-contain p-1"
                  />
                </div>
              );
            })}
          </div>

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label={`Previous ${project.title} screenshot`}
                className="absolute left-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-black/85 hover:text-[#3ddc97] group-hover:opacity-100"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={`Next ${project.title} screenshot`}
                className="absolute right-2.5 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/65 text-white opacity-0 backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-black/85 hover:text-[#3ddc97] group-hover:opacity-100"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Bottom Center Interactive Dot Indicators */}
              <div
                role="tablist"
                aria-label={`${project.title} screenshots`}
                className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1.5 backdrop-blur-sm"
              >
                {slides.map((_, dotIdx) => {
                  const isActive = dotIdx === activeSlide;
                  return (
                    <button
                      key={dotIdx}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View screenshot ${dotIdx + 1}`}
                      onClick={() => setActiveSlide(dotIdx)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-5 bg-[#3ddc97]"
                          : "w-2 bg-white/45 hover:bg-white/80"
                      }`}
                    />
                  );
                })}
              </div>
            </>
          )}
        </div>

        {/* Right: Project Details */}
        <div className="flex flex-col lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3ddc97]/35 bg-[#173325] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#3ddc97]">
              <Sparkles className="h-3 w-3 shrink-0" />
              <span>{metricLabel}</span>
            </span>

            <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#8ea39b]">
              {numberLabel} · {project.category}
            </span>
          </div>

          <h3 className="mt-4 font-[family-name:var(--font-display)] text-2xl font-bold text-white transition-colors duration-300 group-hover:text-[#3ddc97]">
            {project.title}
          </h3>

          {bullets.length > 1 ? (
            <ul className="mt-3.5 space-y-2 text-[14px] leading-[1.6] text-[#c9d6d0]">
              {bullets.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3ddc97]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3.5 text-[14px] leading-[1.65] text-[#c9d6d0]">
              {project.description}
            </p>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {techTags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-[#26322e] bg-[#0b0f0e] px-3 py-1 text-[12px] font-medium text-[#c9d6d0] transition-colors duration-200 hover:border-[#3ddc97]/40 hover:text-white"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="pt-6">
            <a
              href={project.project_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#18221f] px-5 py-2.5 text-[14px] font-semibold text-white ring-1 ring-[#26322e] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3ddc97]/50 hover:bg-[#1e2c28] hover:text-[#3ddc97]"
            >
              <SiGithub className="h-4 w-4 shrink-0" />
              <span>GitHub Source</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#3ddc97]" />
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97]">
              Featured projects
            </p>
            <ScrollWeightText className="mt-4 font-[family-name:var(--font-display)] text-3xl text-white sm:text-5xl lg:text-[52px]">
              Some of my recent work
            </ScrollWeightText>
          </div>
        </Reveal>

        {/* Stacking Cards Deck */}
        <div className="mt-12 space-y-10 pb-10 sm:space-y-14 sm:pb-16">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              total={projects.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
