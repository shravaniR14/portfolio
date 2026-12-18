"use client";

import type { SkillItem } from "@/types/portfolio";
import { Download } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

interface HeroSectionProps {
  heroSkills: SkillItem[];
  resumeUrl: string | null;
}

export function HeroSection({ heroSkills, resumeUrl }: HeroSectionProps) {
  const [resumeHint, setResumeHint] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);

  const handleResumeClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (!resumeUrl) {
      setResumeHint(
        "Update NEXT_PUBLIC_SUPABASE_URL in .env.local to your project URL (https://<project-ref>.supabase.co) and upload your PDF to the 'resumes' Storage bucket."
      );
      window.setTimeout(() => setResumeHint(null), 6000);
      return;
    }

    setDownloading(true);
    setResumeHint(null);
    try {
      const response = await fetch("/api/resume");
      if (!response.ok) {
        const body = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        setResumeHint(
          body.error ||
            "Could not download resume from Supabase Storage. Please check your bucket and file."
        );
        window.setTimeout(() => setResumeHint(null), 6000);
        return;
      }

      const blob = await response.blob();
      const objectUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = "Shravani_Rudrawar_Resume.pdf";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(objectUrl);
    } catch {
      setResumeHint(
        "Network error while downloading resume from Supabase Storage."
      );
      window.setTimeout(() => setResumeHint(null), 6000);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden py-16 sm:py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 px-6 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left Column */}
        <div className="animate-fade-up lg:col-span-7">
          <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97] sm:text-[14px]">
            AI/ML Engineer &nbsp;|&nbsp; Data Science &nbsp;|&nbsp; Generative AI
          </p>

          <h1 className="mt-5 font-[family-name:var(--font-display)] text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-7xl lg:text-[84px]">
            Hi, I&apos;m
            <span className="block text-[#3ddc97]">Shravani.</span>
          </h1>

          <p className="mt-7 max-w-[580px] text-base leading-[1.7] text-[#c9d6d0] sm:text-[18px]">
            I build end-to-end intelligent systems, from model training and
            computer vision to LLM apps and Docker deployment. Currently an AI
            Engineer Intern at Foxscan.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center rounded-full bg-[#3ddc97] px-8 py-4 text-[16px] font-bold text-[#06140e] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              View My Work
            </a>

            <button
              type="button"
              onClick={handleResumeClick}
              disabled={downloading}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#18221f] px-8 py-4 text-[16px] font-bold text-white ring-1 ring-[#26322e] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3ddc97]/40 hover:bg-[#1e2c28] disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Download className="h-4 w-4 text-[#3ddc97]" />
              <span>{downloading ? "Downloading..." : "Download Resume"}</span>
            </button>
          </div>

          {resumeHint && (
            <p
              role="status"
              className="mt-4 max-w-[560px] rounded-xl border border-[#3ddc97]/35 bg-[#111a16] px-4 py-3 text-sm text-[#c9d6d0]"
            >
              {resumeHint}
            </p>
          )}

          <div className="mt-12">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97] sm:text-[14px]">
              Technologies I work with
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {heroSkills.map((skill) => (
                <span
                  key={skill.id}
                  className="inline-flex items-center justify-center rounded-full bg-[#111a16] px-5 py-2.5 text-[14px] font-bold text-[#3ddc97] ring-1 ring-[#1d2824]"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Concentric Rings, Curved Arrow, Portrait & Code Card */}
        <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative flex h-[430px] w-full max-w-[460px] items-center justify-center sm:h-[520px]">
            {/* Outer concentric ring */}
            <div
              aria-hidden="true"
              className="animate-soft-pulse pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-[#3ddc97]/[0.05] sm:h-[490px] sm:w-[490px]"
            />
            {/* Inner concentric ring */}
            <div
              aria-hidden="true"
              className="animate-soft-pulse pointer-events-none absolute h-[300px] w-[300px] rounded-full bg-[#3ddc97]/[0.14] [animation-delay:1.5s] sm:h-[385px] sm:w-[385px]"
            />

            {/* Curved Emerald Arrow */}
            <svg
              aria-hidden="true"
              viewBox="0 0 120 110"
              className="pointer-events-none absolute -left-2 top-24 z-20 hidden h-24 w-24 text-[#3ddc97] sm:block"
              fill="none"
            >
              <path
                d="M10 15 C 52 22, 82 48, 102 88"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M90 83 L103 90 L106 75"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            {/* Portrait Container */}
            <div className="relative z-10 h-[330px] w-[280px] overflow-hidden rounded-lg shadow-2xl sm:h-[400px] sm:w-[340px]">
              <Image
                src="/images/portrait.png"
                alt="Portrait of Shravani Rudrawar"
                fill
                priority
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
