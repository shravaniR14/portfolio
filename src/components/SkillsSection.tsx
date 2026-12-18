import { Reveal } from "@/components/Reveal";
import { ScrollWeightText } from "@/components/ScrollWeightText";
import { SkillIcon } from "@/components/SkillIcon";
import type { SkillItem } from "@/types/portfolio";

interface SkillsSectionProps {
  coreSkills: SkillItem[];
  secondarySkills: SkillItem[];
}

export function SkillsSection({
  coreSkills,
  secondarySkills,
}: SkillsSectionProps) {
  return (
    <section id="skills" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-8">
        {/* Centered Heading */}
        <Reveal>
          <div className="text-center">
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97]">
              My skills
            </p>
            <ScrollWeightText className="mt-4 font-[family-name:var(--font-display)] text-3xl text-white sm:text-5xl lg:text-[52px]">
              Technologies I master
            </ScrollWeightText>
          </div>
        </Reveal>

        {/* Core Skills 3x3 Progress Grid */}
        <Reveal delay={80}>
          <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {coreSkills.map((skill) => {
              const pct = Math.min(100, Math.max(0, skill.proficiency ?? 0));
              return (
                <div key={skill.id} className="group flex items-start gap-4">
                  {/* Left Transparent Brand Icon */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-transparent transition-transform duration-300 group-hover:scale-110">
                    <SkillIcon
                      name={skill.name}
                      iconUrl={skill.icon_url}
                      size="md"
                    />
                  </div>

                  {/* Label, Percentage & Progress Bar */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-[18px] font-semibold text-white">
                        {skill.name}
                      </span>
                      <span className="text-[16px] font-semibold text-[#3ddc97]">
                        {pct}%
                      </span>
                    </div>

                    <div
                      role="progressbar"
                      aria-valuenow={pct}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.name} proficiency`}
                      className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#1d2824]"
                    >
                      <div
                        className="h-full rounded-full bg-[#3ddc97] transition-all duration-700 ease-out"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Secondary Skills Pills */}
        {secondarySkills.length > 0 && (
          <Reveal delay={140}>
            <div className="mt-16">
              <p className="text-center text-[14px] font-semibold uppercase tracking-[0.12em] text-[#8ea39b]">
                More technologies from my CV
              </p>
              <div className="mx-auto mt-6 flex max-w-[1040px] flex-wrap items-center justify-center gap-3">
                {secondarySkills.map((skill) => (
                  <span
                    key={skill.id}
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-[#111a16] px-5 text-[13px] font-bold text-[#3ddc97] ring-1 ring-[#1d2824] transition-all duration-200 hover:-translate-y-0.5 hover:ring-[#3ddc97]/45"
                  >
                    <SkillIcon
                      name={skill.name}
                      iconUrl={skill.icon_url}
                      size="sm"
                    />
                    <span>{skill.name}</span>
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
