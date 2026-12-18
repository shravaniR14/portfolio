import { Code2 } from "lucide-react";
import Image from "next/image";
import type { ComponentType } from "react";
import {
  SiC,
  SiDocker,
  SiFastapi,
  SiFlask,
  SiGit,
  SiGoogle,
  SiGooglecloud,
  SiHuggingface,
  SiJupyter,
  SiLangchain,
  SiMediapipe,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiQdrant,
  SiR,
  SiReact,
  SiResend,
  SiScikitlearn,
  SiStreamlit,
  SiSupabase,
  SiTensorflow,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { TbSql } from "react-icons/tb";

interface IconRendererProps {
  className?: string;
}

function ScikitImageSvg({ className }: IconRendererProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.5" stroke="#38BDF8" strokeWidth="1.8" />
      <path
        d="M7.5 15.5L10.8 11.2L13.5 14L16.5 9.5"
        stroke="#F7931E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="8.5" r="1.4" fill="#F7931E" />
    </svg>
  );
}

function JoblibSvg({ className }: IconRendererProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="3"
        y="4"
        width="6"
        height="6"
        rx="1.5"
        stroke="#F7931E"
        strokeWidth="1.8"
      />
      <rect
        x="15"
        y="4"
        width="6"
        height="6"
        rx="1.5"
        stroke="#3ddc97"
        strokeWidth="1.8"
      />
      <rect
        x="9"
        y="14"
        width="6"
        height="6"
        rx="1.5"
        stroke="#38BDF8"
        strokeWidth="1.8"
      />
      <path
        d="M9 7H15M6 10V17H9M18 10V17H15"
        stroke="#c9d6d0"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface BrandIconEntry {
  Component: ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
}

const BRAND_ICON_MAP: Record<string, BrandIconEntry> = {
  python: { Component: SiPython, color: "#3776AB" },
  "scikit-learn": { Component: SiScikitlearn, color: "#F7931E" },
  tensorflow: { Component: SiTensorflow, color: "#FF6F00" },
  pandas: { Component: SiPandas, color: "#E2E8F0" },
  streamlit: { Component: SiStreamlit, color: "#FF4B4B" },
  react: { Component: SiReact, color: "#61DAFB" },
  postgresql: { Component: SiPostgresql, color: "#4169E1" },
  docker: { Component: SiDocker, color: "#2496ED" },
  "hugging face": { Component: SiHuggingface, color: "#FFD21E" },
  numpy: { Component: SiNumpy, color: "#4DABCF" },
  flask: { Component: SiFlask, color: "#FFFFFF" },
  fastapi: { Component: SiFastapi, color: "#009688" },
  "next.js": { Component: SiNextdotjs, color: "#FFFFFF" },
  mysql: { Component: SiMysql, color: "#4479A1" },
  mongodb: { Component: SiMongodb, color: "#47A248" },
  "git / github": { Component: SiGit, color: "#F05032" },
  git: { Component: SiGit, color: "#F05032" },
  github: { Component: SiGit, color: "#FFFFFF" },
  "google cloud": { Component: SiGooglecloud, color: "#4285F4" },
  "jupyter notebook": { Component: SiJupyter, color: "#F37626" },
  r: { Component: SiR, color: "#276DC3" },
  c: { Component: SiC, color: "#A8B9CC" },
  sql: { Component: TbSql, color: "#3ddc97" },
  opencv: { Component: SiOpencv, color: "#7C8CFF" },
  langchain: { Component: SiLangchain, color: "#3ddc97" },
  mediapipe: { Component: SiMediapipe, color: "#00B4D8" },
  typescript: { Component: SiTypescript, color: "#3178C6" },
  resend: { Component: SiResend, color: "#FFFFFF" },
  "scikit-image": { Component: ScikitImageSvg, color: "#F7931E" },
  joblib: { Component: JoblibSvg, color: "#F7931E" },
  "google oauth": { Component: SiGoogle, color: "#4285F4" },
  supabase: { Component: SiSupabase, color: "#3ECF8E" },
  vercel: { Component: SiVercel, color: "#FFFFFF" },
  qdrant: { Component: SiQdrant, color: "#DC244C" },
};

interface SkillIconProps {
  name: string;
  iconUrl: string | null;
  size?: "md" | "sm";
}

export function SkillIcon({ name, iconUrl, size = "md" }: SkillIconProps) {
  const px = size === "md" ? 40 : 18;
  const sizeClass = size === "md" ? "h-10 w-10" : "h-[18px] w-[18px]";

  if (iconUrl) {
    return (
      <Image
        src={iconUrl}
        alt={`${name} logo`}
        width={px}
        height={px}
        className={`${sizeClass} shrink-0 bg-transparent object-contain`}
      />
    );
  }

  const normalized = name.trim().toLowerCase();
  const brand = BRAND_ICON_MAP[normalized];

  if (brand) {
    const { Component, color } = brand;
    return (
      <Component
        aria-hidden="true"
        className={`${sizeClass} shrink-0 bg-transparent`}
        style={{ color }}
      />
    );
  }

  return (
    <Code2
      aria-hidden="true"
      className={`${sizeClass} shrink-0 bg-transparent text-[#3ddc97]`}
    />
  );
}
