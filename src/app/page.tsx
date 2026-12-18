import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ParallaxStarsBackground } from "@/components/ParallaxStarsBackground";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { getPortfolioData } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export default async function Home() {
  const data = await getPortfolioData();

  return (
    <div className="relative min-h-screen bg-[#0b0f0e] text-white">
      <ParallaxStarsBackground ambient speed={0.85} />
      <div className="relative z-10">
        <Navbar />
        <main>
          <HeroSection heroSkills={data.heroSkills} resumeUrl={data.resumeUrl} />
          <AboutSection />
          <SkillsSection
            coreSkills={data.coreSkills}
            secondarySkills={data.secondarySkills}
          />
          <ProjectsSection projects={data.projects} />
          <ExperienceSection experience={data.experience} />
          <EducationSection
            education={data.education}
            certifications={data.certifications}
          />
        </main>
        <ContactSection />
      </div>
    </div>
  );
}
