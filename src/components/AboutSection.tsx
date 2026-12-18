import { Reveal } from "@/components/Reveal";
import { ScrollWeightText } from "@/components/ScrollWeightText";

const HIGHLIGHTS = [
  {
    badge: "AI",
    value: "91.37%",
    accentValue: true,
    caption: "Accuracy on my crack-detection model",
  },
  {
    badge: "{ }",
    value: "30K",
    accentValue: false,
    caption: "Training images in that dataset",
  },
  {
    badge: "GPA",
    value: "8.27",
    accentValue: false,
    caption: "BCA (Data Science), Sri Balaji University",
  },
  {
    badge: "</>",
    value: "4",
    accentValue: false,
    caption: "Projects built end to end",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-24 scroll-mt-20">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left Narrative */}
        <Reveal className="lg:col-span-6">
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-[#3ddc97]">
              About me
            </p>
            <ScrollWeightText className="mt-4 font-[family-name:var(--font-display)] text-3xl leading-[1.12] text-white sm:text-5xl lg:text-[52px]">
              Turning data into systems that actually work.
            </ScrollWeightText>
            <p className="mt-7 text-base leading-[1.7] text-[#c9d6d0] sm:text-[18px]">
              Computer Applications (Data Science) graduate specialising in AI/ML
              and Computer Vision. I&apos;ve taken models from training to
              containerised deployment using Python, Scikit-learn, OpenCV,
              FastAPI, SQL and Docker, and I&apos;m comfortable across machine
              learning, NLP and LLM-powered applications.
            </p>
          </div>
        </Reveal>

        {/* Right 2x2 Stat Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-6">
          {HIGHLIGHTS.map((item, idx) => (
            <Reveal key={item.badge} delay={idx * 70}>
              <div className="h-full rounded-[22px] border border-[#1a2822] bg-[#111a16] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#3ddc97]/40 hover:shadow-[0_12px_32px_-16px_rgba(61,220,151,0.2)]">
                <div className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#173325] text-[13px] font-bold text-[#3ddc97]">
                  {item.badge}
                </div>

                <p
                  className={`mt-5 font-[family-name:var(--font-display)] text-[38px] font-bold leading-[1.2] ${
                    item.accentValue ? "text-[#3ddc97]" : "text-white"
                  }`}
                >
                  {item.value}
                </p>

                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#c9d6d0]">
                  {item.caption}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
