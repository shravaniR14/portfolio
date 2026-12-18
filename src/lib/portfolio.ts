import {
  FALLBACK_CERTIFICATIONS,
  FALLBACK_EDUCATION,
  FALLBACK_EXPERIENCE,
  FALLBACK_PROJECTS,
  FALLBACK_SKILLS,
} from "@/data/fallback";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabase";
import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  PortfolioData,
  ProjectItem,
  SkillItem,
} from "@/types/portfolio";

export async function getPortfolioData(): Promise<PortfolioData> {
  const configured = isSupabaseConfigured();
  const supabase = getSupabaseClient();

  let skills: SkillItem[] = FALLBACK_SKILLS;
  let projects: ProjectItem[] = FALLBACK_PROJECTS;
  let experience: ExperienceItem[] = FALLBACK_EXPERIENCE;
  let education: EducationItem[] = FALLBACK_EDUCATION;
  let certifications: CertificationItem[] = FALLBACK_CERTIFICATIONS;
  let resumeUrl: string | null = null;

  if (supabase) {
    const [
      skillsRes,
      projectsRes,
      experienceRes,
      educationRes,
      certificationsRes,
    ] = await Promise.all([
      supabase
        .from("skills")
        .select(
          "id, name, category, proficiency, icon_url, badge_text, sort_order"
        )
        .order("sort_order", { ascending: true }),
      supabase
        .from("projects")
        .select("*")
        .eq("is_featured", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("experience")
        .select(
          "id, role, company, period, location, highlights, is_current, sort_order"
        )
        .order("sort_order", { ascending: true }),
      supabase
        .from("education")
        .select("id, degree, institution, location, period, gpa, sort_order")
        .order("sort_order", { ascending: true }),
      supabase
        .from("certifications")
        .select("*")
        .order("sort_order", { ascending: true }),
    ]);

    if (!skillsRes.error && skillsRes.data && skillsRes.data.length > 0) {
      skills = skillsRes.data as SkillItem[];
    }

    if (!projectsRes.error && projectsRes.data && projectsRes.data.length > 0) {
      const dbProjects = (projectsRes.data as ProjectItem[]).map((project) => {
        const fallbackMatch = FALLBACK_PROJECTS.find(
          (f) => f.title.toLowerCase() === project.title.toLowerCase()
        );
        return {
          ...project,
          description: fallbackMatch?.description ?? project.description,
          tech_stack: fallbackMatch?.tech_stack ?? project.tech_stack,
          images:
            project.images && project.images.length > 0
              ? project.images
              : fallbackMatch?.images ?? [project.image_url],
          metric_badge:
            project.metric_badge ??
            fallbackMatch?.metric_badge ??
            "90%+ Accuracy",
        };
      });

      const missingFallbackProjects = FALLBACK_PROJECTS.filter(
        (fallbackProj) =>
          !dbProjects.some(
            (dbProj) =>
              dbProj.title.toLowerCase() === fallbackProj.title.toLowerCase() ||
              dbProj.project_url === fallbackProj.project_url
          )
      );

      projects = [...dbProjects, ...missingFallbackProjects].sort(
        (a, b) => a.sort_order - b.sort_order
      );
    }

    if (
      !experienceRes.error &&
      experienceRes.data &&
      experienceRes.data.length > 0
    ) {
      experience = experienceRes.data as ExperienceItem[];
    }

    if (
      !educationRes.error &&
      educationRes.data &&
      educationRes.data.length > 0
    ) {
      education = educationRes.data as EducationItem[];
    }

    if (
      !certificationsRes.error &&
      certificationsRes.data &&
      certificationsRes.data.length > 0
    ) {
      certifications = (certificationsRes.data as CertificationItem[]).map(
        (cert) => {
          const fallbackMatch = FALLBACK_CERTIFICATIONS.find(
            (f) => f.title.toLowerCase() === cert.title.toLowerCase()
          );
          return {
            ...cert,
            subtitle: cert.subtitle ?? fallbackMatch?.subtitle ?? null,
            image_url: cert.image_url ?? fallbackMatch?.image_url ?? null,
          };
        }
      );
    }

    const bucket = process.env.NEXT_PUBLIC_RESUME_BUCKET || "resumes";
    const file =
      process.env.NEXT_PUBLIC_RESUME_FILE || "Shravani_Rudrawar_Resume.pdf";
    const { data: storageData } = supabase.storage
      .from(bucket)
      .getPublicUrl(file);
    if (storageData?.publicUrl) {
      resumeUrl = storageData.publicUrl;
    }
  }

  return {
    heroSkills: skills.filter((s) => s.category === "hero"),
    coreSkills: skills.filter((s) => s.category === "core"),
    secondarySkills: skills.filter((s) => s.category === "secondary"),
    projects,
    experience,
    education,
    certifications,
    resumeUrl,
    supabaseConfigured: configured,
  };
}
