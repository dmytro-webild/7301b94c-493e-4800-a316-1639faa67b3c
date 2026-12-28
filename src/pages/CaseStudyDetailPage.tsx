import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/kit/Reveal";
import PageHeader from "@/components/ui/PageHeader";
import ParallaxImage from "@/components/ui/ParallaxImage";
import CtaBanner from "@/components/ui/CtaBanner";
import { PROJECTS } from "@/data/siteData";

export default function CaseStudyDetailPage() {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((item) => item.slug === slug);

  if (projectIndex === -1) {
    return <Navigate to="/portfolio" replace />;
  }

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <>
      <PageHeader
        eyebrow={`${project.category} · ${project.label}`}
        title={project.title}
        description={project.summary}
        backLink={{ label: "Back to Portfolio", to: "/portfolio" }}
        meta="Case Study"
      />

      <section className="bg-[#FFFFFF] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <ParallaxImage
            src={project.imageSrc}
            alt={project.imageAlt}
            priority
            offset={36}
            className="aspect-[16/9] w-full rounded-[var(--radius-image)] border border-[#E5E5E5] lg:aspect-[21/9]"
          />

          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="flex flex-col gap-12 lg:col-span-7">
              <Reveal variant="up">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Overview
                </p>
                <p className="mt-4 text-[length:var(--text-h3)] font-normal leading-relaxed text-[#111111]">
                  {project.overview}
                </p>
              </Reveal>

              <Reveal variant="up" delay={0.08} className="border-t border-[#E5E5E5] pt-10">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  The Challenge
                </p>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-relaxed text-[#777777]">
                  {project.challenge}
                </p>
              </Reveal>

              <Reveal variant="up" delay={0.14} className="border-t border-[#E5E5E5] pt-10">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Engineering Approach
                </p>
                <p className="mt-4 text-[length:var(--text-body-lg)] leading-relaxed text-[#777777]">
                  {project.approach}
                </p>
              </Reveal>
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-[var(--radius-card)] border border-[#E5E5E5] bg-[#F5F5F5] p-8 lg:sticky lg:top-28">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Key Deliverables
                </p>
                <ul className="mt-6 flex flex-col gap-3.5">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[length:var(--text-small)] leading-relaxed text-[#222222]">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#000000]" strokeWidth={2} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-[#E5E5E5] pt-6">
                  <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                    Disciplines
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.domains.map((domain) => (
                      <span
                        key={domain}
                        className="rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-1 text-[length:var(--text-label)] font-medium text-[#111111]"
                      >
                        {domain}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to="/contact"
                  className="btn-primary mt-8 h-12 w-full rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                >
                  <span>Discuss a Similar Project</span>
                  <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Next Case Study */}
      <section className="border-t border-[#E5E5E5] bg-[#FFFFFF] py-16">
        <div className="mx-auto w-[var(--container)]">
          <Link
            to={`/portfolio/${nextProject.slug}`}
            className="group grid grid-cols-1 items-center gap-6 md:grid-cols-12"
          >
            <div className="md:col-span-7">
              <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Next Case Study · {nextProject.category}
              </p>
              <p className="mt-2 font-[family-name:var(--font-heading)] text-[length:var(--text-h1)] font-medium tracking-[-0.03em] text-[#000000]">
                {nextProject.title}
              </p>
              <span className="mt-4 inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-[#111111]">
                <span>Read Case Study</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </div>
            <div className="md:col-span-5">
              <ParallaxImage
                src={nextProject.imageSrc}
                alt={nextProject.imageAlt}
                offset={16}
                className="aspect-[16/10] w-full rounded-[var(--radius-image)] border border-[#E5E5E5]"
                imgClassName="group-hover:scale-[1.03]"
              />
            </div>
          </Link>
        </div>
      </section>

      <CtaBanner surface="muted" />
    </>
  );
}
