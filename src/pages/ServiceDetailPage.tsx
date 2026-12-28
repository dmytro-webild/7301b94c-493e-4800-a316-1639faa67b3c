import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Reveal from "@/components/kit/Reveal";
import PageHeader from "@/components/ui/PageHeader";
import ParallaxImage from "@/components/ui/ParallaxImage";
import CtaBanner from "@/components/ui/CtaBanner";
import { APPROACH_STEPS, PROJECTS, SERVICES } from "@/data/siteData";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const serviceIndex = SERVICES.findIndex((item) => item.slug === slug);

  if (serviceIndex === -1) {
    return <Navigate to="/services" replace />;
  }

  const service = SERVICES[serviceIndex];
  const nextService = SERVICES[(serviceIndex + 1) % SERVICES.length];
  const relatedProjects = PROJECTS.filter((project) =>
    service.relatedProjectSlugs.includes(project.slug),
  );

  return (
    <>
      <PageHeader
        eyebrow={`${service.number} · Service Detail`}
        title={service.title}
        description={service.description}
        backLink={{ label: "Back to Services", to: "/services" }}
        meta={`Ideal for ${service.idealFor.join(" · ")}`}
      />

      <section className="bg-[#FFFFFF] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <ParallaxImage
            src={service.imageSrc}
            alt={service.imageAlt}
            priority
            offset={36}
            className="aspect-[16/9] w-full rounded-[var(--radius-image)] border border-[#E5E5E5] lg:aspect-[21/9]"
          />

          <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal variant="fade">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Overview
                </p>
              </Reveal>
              <Reveal variant="up" delay={0.08}>
                <p className="mt-4 text-[length:var(--text-h3)] font-normal leading-relaxed text-[#111111]">
                  {service.overview}
                </p>
              </Reveal>

              <div className="mt-14 border-t border-[#E5E5E5] pt-10">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Core Capabilities
                </p>
                <ul className="mt-6 divide-y divide-[#E5E5E5] border-t border-b border-[#E5E5E5]">
                  {service.capabilities.map((capability, idx) => (
                    <li key={capability} className="flex items-center gap-4 py-4 text-[length:var(--text-body)] text-[#111111]">
                      <span className="w-6 shrink-0 text-[length:var(--text-label)] font-medium text-[#777777]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span>{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-[var(--radius-card)] border border-[#E5E5E5] bg-[#F5F5F5] p-8 lg:sticky lg:top-28">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Typical Deliverables
                </p>
                <ul className="mt-6 flex flex-col gap-3.5">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[length:var(--text-small)] leading-relaxed text-[#222222]">
                      <Check className="mt-0.5 size-4 shrink-0 text-[#000000]" strokeWidth={2} aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 border-t border-[#E5E5E5] pt-6">
                  <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                    Designed For
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.idealFor.map((group) => (
                      <span
                        key={group}
                        className="rounded-full border border-[#E5E5E5] bg-[#FFFFFF] px-3 py-1 text-[length:var(--text-label)] font-medium text-[#111111]"
                      >
                        {group}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="btn-primary mt-8 h-12 w-full rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                >
                  <span>Start This Project</span>
                  <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Execution Steps */}
      <section className="border-t border-[#E5E5E5] bg-[#F5F5F5] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
            Engagement Flow
          </p>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {APPROACH_STEPS.map((step) => (
              <div key={step.number} className="border-t border-[#111111] pt-5">
                <span className="text-[length:var(--text-label)] font-medium text-[#777777]">{step.number}</span>
                <h3 className="mt-3 text-[length:var(--text-h3)] font-medium text-[#000000]">{step.title}</h3>
                <p className="mt-2 text-[length:var(--text-small)] leading-relaxed text-[#777777]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Case Studies */}
      {relatedProjects.length > 0 && (
        <section className="border-t border-[#E5E5E5] bg-[#FFFFFF] py-[var(--section-space)]">
          <div className="mx-auto w-[var(--container)]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Related Work
                </p>
                <h2 className="mt-3 text-[length:var(--text-h2)] font-medium text-[#000000]">
                  Case studies in this discipline
                </h2>
              </div>
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-[#111111] hover:text-[#777777]"
              >
                <span>All Projects</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedProjects.map((project) => (
                <Link key={project.slug} to={`/portfolio/${project.slug}`} className="group block">
                  <ParallaxImage
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    offset={20}
                    className="aspect-[4/3] w-full rounded-[var(--radius-image)] border border-[#E5E5E5]"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                        {project.category}
                      </p>
                      <h3 className="mt-1 text-[length:var(--text-h3)] font-medium text-[#000000]">
                        {project.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="size-5 text-[#111111] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Next Service */}
      <section className="border-t border-[#E5E5E5] bg-[#FFFFFF] py-14">
        <div className="mx-auto w-[var(--container)]">
          <Link
            to={`/services/${nextService.slug}`}
            className="group flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
          >
            <div>
              <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Next Service
              </p>
              <p className="mt-2 font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] font-medium text-[#000000]">
                {nextService.title}
              </p>
            </div>
            <ArrowRight className="size-6 text-[#111111] transition-transform duration-300 group-hover:translate-x-2" strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CtaBanner surface="muted" />
    </>
  );
}
