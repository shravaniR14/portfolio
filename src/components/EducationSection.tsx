"use client";

import { Reveal } from "@/components/Reveal";
import { ScrollWeightText } from "@/components/ScrollWeightText";
import type { CertificationItem, EducationItem } from "@/types/portfolio";
import { Award, Calendar, Eye, GraduationCap, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface EducationSectionProps {
  education: EducationItem[];
  certifications: CertificationItem[];
}

export function EducationSection({
  education,
  certifications,
}: EducationSectionProps) {
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedCert) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCert(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedCert]);

  return (
    <section id="education" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97]">
              Education &amp; Credentials
            </p>
            <ScrollWeightText className="mt-4 font-[family-name:var(--font-display)] text-3xl text-white sm:text-5xl lg:text-[52px]">
              Academic background &amp; certifications
            </ScrollWeightText>
          </div>
        </Reveal>

        {/* Education Card(s) */}
        <div className="mt-12 space-y-6">
          {education.map((item) => (
            <Reveal key={item.id} delay={60}>
              <article className="rounded-[22px] border border-[#1a2822] bg-[#111a16] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#3ddc97]/40 hover:shadow-[0_12px_32px_-16px_rgba(61,220,151,0.2)] sm:p-8">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#173325] text-[#3ddc97]">
                    <GraduationCap className="h-6 w-6" />
                  </div>

                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-white sm:text-2xl">
                      {item.degree}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-[#c9d6d0]">
                      {item.institution}
                      {item.location ? `, ${item.location}` : ""}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:justify-end">
                  <span className="inline-flex items-center rounded-full bg-[#173325] px-4 py-1.5 text-[13px] font-bold text-[#3ddc97]">
                    {item.period}
                  </span>
                  {item.gpa && (
                    <span className="inline-flex items-center rounded-full border border-[#26322e] bg-[#0b0f0e] px-4 py-1.5 text-[13px] font-semibold text-[#c9d6d0]">
                      GPA: {item.gpa}
                    </span>
                  )}
                </div>
              </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Certifications & Credentials 3-Column Compact Card Grid */}
        {certifications.length > 0 && (
          <div className="mt-14">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97]">
              Certifications &amp; Credentials
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert, idx) => (
                <Reveal key={cert.id} delay={(idx % 3) * 70} className="flex">
                  <article className="flex w-full flex-col rounded-[22px] border border-[#1a2822] bg-[#111a16] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#3ddc97]/45 hover:shadow-[0_12px_32px_-16px_rgba(61,220,151,0.2)]">
                  {/* Amber Icon Badge + Issuer Tag & Date */}
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex min-w-0 items-center gap-2 rounded-full border border-amber-400/25 bg-amber-500/15 px-3 py-1 text-[12px] font-semibold text-amber-300">
                      <Award className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span className="truncate">{cert.issuer}</span>
                    </span>

                    <span className="inline-flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-[#8ea39b]">
                      <Calendar className="h-3.5 w-3.5 text-[#3ddc97]" />
                      <span>{cert.issue_date}</span>
                    </span>
                  </div>

                  {/* Bold Certificate Title */}
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold leading-snug text-white">
                    {cert.title}
                  </h3>

                  {/* 2-line Description */}
                  {cert.subtitle && (
                    <p className="mt-2 line-clamp-2 text-[14px] leading-relaxed text-[#c9d6d0]">
                      {cert.subtitle}
                    </p>
                  )}

                  {/* View Certificate Modal Trigger */}
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedCert(cert)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#18221f] px-5 py-2.5 text-[14px] font-semibold text-white ring-1 ring-[#26322e] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3ddc97]/50 hover:text-[#3ddc97]"
                    >
                      <Eye className="h-4 w-4 text-[#3ddc97]" />
                      <span>View Certificate</span>
                    </button>
                  </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          onClick={() => setSelectedCert(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-[22px] border border-[#26322e] bg-[#111a16] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#1a2822] px-6 py-4">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/25 bg-amber-500/15 px-3 py-0.5 text-[12px] font-semibold text-amber-300">
                  <Award className="h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>{selectedCert.issuer}</span>
                </span>
                <h3
                  id="certificate-modal-title"
                  className="mt-2 font-[family-name:var(--font-display)] text-lg font-bold text-white sm:text-xl"
                >
                  {selectedCert.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Close certificate preview"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#26322e] bg-[#0b0f0e] text-[#c9d6d0] transition hover:border-[#3ddc97]/50 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Full-Size Certificate Image */}
            <div className="flex flex-1 items-center justify-center overflow-auto bg-[#0b0f0e] p-4 sm:p-6">
              {selectedCert.image_url ? (
                <Image
                  src={selectedCert.image_url}
                  alt={`${selectedCert.title} certificate`}
                  width={1600}
                  height={1100}
                  className="max-h-[72vh] w-auto rounded-lg object-contain"
                />
              ) : (
                <div className="flex h-64 flex-col items-center justify-center gap-3 text-[#8ea39b]">
                  <Award className="h-12 w-12 text-amber-400/70" />
                  <p className="text-sm">Certificate preview unavailable.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
