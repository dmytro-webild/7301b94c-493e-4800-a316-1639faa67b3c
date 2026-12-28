import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/kit/Reveal";
import PageHeader from "@/components/ui/PageHeader";
import ParallaxImage from "@/components/ui/ParallaxImage";
import CtaBanner from "@/components/ui/CtaBanner";
import { APPROACH_STEPS, SERVICES } from "@/data/siteData";

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Five disciplines. One integrated standard."
        description="Every engagement—whether software, connected hardware, brand identity, or technical documentation—is approached with architectural clarity and end-to-end discipline."
        meta="05 Core Practices"
      />

      <section className="bg-[#FFFFFF] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)] flex flex-col divide-y divide-[#E5E5E5]">
          {SERVICES.map((service, index) => {
            const reverse = index % 2 === 1;
            return (
              <article
                key={service.slug}
                className="grid grid-cols-1 items-center gap-10 py-14 first:pt-0 last:pb-0 lg:grid-cols-12 lg:gap-14 lg:py-20"
              >
                <Reveal
                  variant="up"
                  className={reverse ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}
                >
                  <ParallaxImage
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    offset={24}
                    className="aspect-[4/3] w-full rounded-[var(--radius-image)] border border-[#E5E5E5]"
                  />
                </Reveal>

                <Reveal
                  variant="up"
                  delay={0.08}
                  className={reverse ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"}
                >
                  <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                    {service.number} · Service
                  </p>
                  <h2 className="mt-4 text-[length:var(--text-h1)] font-medium tracking-[-0.03em] text-[#000000]">
                    {service.title}
                  </h2>
                  <p className="mt-5 text-[length:var(--text-body-lg)] leading-relaxed text-[#777777]">
                    {service.description}
                  </p>

                  <ul className="mt-8 grid grid-cols-1 gap-2.5 border-t border-[#E5E5E5] pt-6 sm:grid-cols-2">
                    {service.capabilities.slice(0, 4).map((capability) => (
                      <li key={capability} className="text-[length:var(--text-small)] text-[#222222]">
                        {capability}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/services/${service.slug}`}
                      className="btn-primary h-11 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                    >
                      <span>View Service Details</span>
                      <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="btn-secondary h-11 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                    >
                      Inquire
                    </Link>
                  </div>
                </Reveal>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-[#E5E5E5] bg-[#F5F5F5] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <Reveal variant="fade">
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
              How We Deliver
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {APPROACH_STEPS.map((step, index) => (
              <Reveal key={step.number} variant="up" delay={index * 0.06} className="border-t border-[#111111] pt-5">
                <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-[#777777]">
                  {step.number}
                </span>
                <h3 className="mt-3 text-[length:var(--text-h2)] font-medium text-[#000000]">
                  {step.title}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-[#777777]">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner surface="white" />
    </>
  );
}
