"use client";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  initials: string;
  discColor: string;
  quote: string;
}

const ROW_ONE: Testimonial[] = [
  {
    id: "t-1",
    name: "Aarav Mehta",
    role: "Lead ML Engineer",
    company: "VectorGrid",
    initials: "AM",
    discColor: "#4F46E5",
    quote:
      "Turned our noisy inspection dataset into a reliable computer-vision pipeline in under three weeks.",
  },
  {
    id: "t-2",
    name: "Priya Nair",
    role: "Engineering Manager",
    company: "CloudScale",
    initials: "PN",
    discColor: "#312E81",
    quote:
      "FastAPI services were clean, well-typed, and containerised with zero friction for our deployment team.",
  },
  {
    id: "t-3",
    name: "Rohan Deshmukh",
    role: "Product Lead",
    company: "SitePulse",
    initials: "RD",
    discColor: "#4338CA",
    quote:
      "The proctoring and LLM assessment workflow cut our manual screening time by more than half.",
  },
  {
    id: "t-4",
    name: "Neha Kulkarni",
    role: "Data Science Mentor",
    company: "FinSight",
    initials: "NK",
    discColor: "#3730A3",
    quote:
      "Strong grasp of feature engineering and model evaluation—always validates metrics before shipping.",
  },
];

const ROW_TWO: Testimonial[] = [
  {
    id: "t-5",
    name: "Siddharth Rao",
    role: "Full-Stack Architect",
    company: "AuthLayer",
    initials: "SR",
    discColor: "#4F46E5",
    quote:
      "Row Level Security policies and multi-method auth flows were rock-solid from day one.",
  },
  {
    id: "t-6",
    name: "Ananya Joshi",
    role: "AI Research Fellow",
    company: "VerbaLabs",
    initials: "AJ",
    discColor: "#312E81",
    quote:
      "Thoughtful approach to semantic search and hybrid retrieval—balances latency with relevance.",
  },
  {
    id: "t-7",
    name: "Vikramaditya Sen",
    role: "Technical Director",
    company: "BuildOps",
    initials: "VS",
    discColor: "#4338CA",
    quote:
      "Communicates complex ML tradeoffs clearly to both engineers and non-technical stakeholders.",
  },
  {
    id: "t-8",
    name: "Kavya Iyer",
    role: "Analytics Lead",
    company: "MetricFlow",
    initials: "KI",
    discColor: "#3730A3",
    quote:
      "From raw data cleaning to Streamlit dashboards, every deliverable is thorough and maintainable.",
  },
];

function TestimonialCard({
  item,
  hidden = false,
}: {
  item: Testimonial;
  hidden?: boolean;
}) {
  return (
    <article
      aria-hidden={hidden || undefined}
      className={`${
        hidden ? "testimonial-duplicate" : ""
      } flex w-full shrink-0 flex-col justify-between rounded-[14px] border border-[#E4E4E7] bg-[#FFFFFF] p-5 shadow-[0_1px_2px_rgba(9,9,11,0.04)] transition-transform duration-300 [transition-timing-function:cubic-bezier(.16,1,.3,1)] hover:-translate-y-0.5 sm:w-[340px]`}
    >
      <p className="text-[14px] font-normal leading-[1.6] text-[#09090B]">
        &ldquo;{item.quote}&rdquo;
      </p>

      <div className="mt-4 flex items-center gap-3">
        <span
          aria-hidden="true"
          style={{ backgroundColor: item.discColor }}
          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold text-[#FFFFFF]"
        >
          {item.initials}
        </span>

        <div className="min-w-0">
          <p className="truncate text-[14px] font-semibold text-[#09090B]">
            {item.name}
          </p>
          <p className="truncate text-[12px] font-semibold text-[#71717A]">
            {item.role} · {item.company}
          </p>
        </div>
      </div>
    </article>
  );
}

function MarqueeRow({
  items,
  direction,
}: {
  items: Testimonial[];
  direction: "left" | "right";
}) {
  return (
    <div className="testimonial-mask overflow-hidden">
      <div
        className={`testimonial-track flex gap-4 ${
          direction === "left"
            ? "testimonial-scroll-left"
            : "testimonial-scroll-right"
        }`}
      >
        {items.map((item) => (
          <TestimonialCard key={item.id} item={item} />
        ))}
        {items.map((item) => (
          <TestimonialCard key={`${item.id}-dup`} item={item} hidden />
        ))}
      </div>
    </div>
  );
}

export function TestimonialsMarquee() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="w-full bg-[#FAFAFA] py-16 text-[#09090B] sm:py-20"
    >
      <style>{`
        @keyframes testimonialLeft {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes testimonialRight {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .testimonial-mask {
          -webkit-mask-image: linear-gradient(
            to right,
            transparent,
            #000 10%,
            #000 90%,
            transparent
          );
          mask-image: linear-gradient(
            to right,
            transparent,
            #000 10%,
            #000 90%,
            transparent
          );
        }

        .testimonial-track {
          width: max-content;
          will-change: transform;
        }

        .testimonial-scroll-left {
          animation: testimonialLeft 72s linear infinite;
        }

        .testimonial-scroll-right {
          animation: testimonialRight 76s linear infinite;
        }

        .testimonial-mask:hover .testimonial-track,
        .testimonial-mask:focus-within .testimonial-track {
          animation-play-state: paused;
        }

        @media (max-width: 639px) {
          .testimonial-mask {
            -webkit-mask-image: none;
            mask-image: none;
            overflow: visible;
          }

          .testimonial-track {
            width: 100%;
            flex-direction: column;
            animation: none !important;
            transform: none !important;
          }

          .testimonial-duplicate {
            display: none !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .testimonial-mask {
            -webkit-mask-image: none;
            mask-image: none;
            overflow: visible;
          }

          .testimonial-track {
            width: 100%;
            display: grid;
            grid-template-columns: repeat(1, minmax(0, 1fr));
            gap: 1rem;
            animation: none !important;
            transform: none !important;
          }

          .testimonial-duplicate {
            display: none !important;
          }
        }

        @media (prefers-reduced-motion: reduce) and (min-width: 640px) {
          .testimonial-track {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (prefers-reduced-motion: reduce) and (min-width: 1024px) {
          .testimonial-track {
            grid-template-columns: repeat(4, minmax(0, 1fr));
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#4F46E5]">
            Testimonials
          </p>
          <h2
            id="testimonials-heading"
            className="mt-2 text-2xl font-bold tracking-tight text-[#09090B] sm:text-3xl"
          >
            Trusted by engineers and product teams
          </h2>
        </div>

        <div className="mt-8 space-y-4">
          <MarqueeRow items={ROW_ONE} direction="left" />
          <MarqueeRow items={ROW_TWO} direction="right" />
        </div>
      </div>
    </section>
  );
}
