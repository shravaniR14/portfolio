import { Reveal } from "@/components/Reveal";
import { ScrollWeightText } from "@/components/ScrollWeightText";
import type { ExperienceItem } from "@/types/portfolio";

interface ExperienceSectionProps {
  experience: ExperienceItem[];
}

export function ExperienceSection({ experience }: ExperienceSectionProps) {
  return (
    <section id="experience" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        <Reveal>
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97]">
              Experience
            </p>
            <ScrollWeightText className="mt-4 font-[family-name:var(--font-display)] text-3xl text-white sm:text-5xl lg:text-[52px]">
              Where I&apos;ve worked
            </ScrollWeightText>
          </div>
        </Reveal>

        <div className="mt-12 space-y-6">
          {experience.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 80}>
              <article className="rounded-[22px] border border-[#1a2822] bg-[#111a16] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#3ddc97]/40 hover:shadow-[0_12px_32px_-16px_rgba(61,220,151,0.2)] sm:p-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Period & Company Meta */}
                <div className="lg:col-span-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#173325] px-4 py-1.5 text-[13px] font-bold text-[#3ddc97]">
                    {item.is_current && (
                      <span className="h-2 w-2 rounded-full bg-[#3ddc97]" />
                    )}
                    {item.period}
                  </span>
                  <p className="mt-4 text-lg font-semibold text-white">
                    {item.company}
                  </p>
                  {item.location && (
                    <p className="mt-1 text-sm text-[#8ea39b]">
                      {item.location}
                    </p>
                  )}
                </div>

                {/* Role & Highlights */}
                <div className="lg:col-span-8">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-[28px]">
                    {item.role}
                  </h3>

                  {item.highlights.length > 0 && (
                    <ul className="mt-4 space-y-3">
                      {item.highlights.map((point, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-[15px] leading-[1.65] text-[#c9d6d0] sm:text-base"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#3ddc97]"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
