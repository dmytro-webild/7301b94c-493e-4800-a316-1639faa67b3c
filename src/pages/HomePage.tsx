import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Reveal from "@/components/kit/Reveal";
import ParallaxImage from "@/components/ui/ParallaxImage";
import CtaBanner from "@/components/ui/CtaBanner";
import {
  APPROACH_STEPS,
  AUDIENCES,
  COMPANY,
  HERO_IMAGE,
  PROJECTS,
  SERVICES,
} from "@/data/siteData";

const featuredProjects = PROJECTS.filter((project) => project.featured);

export default function HomePage() {
  const reduce = useReducedMotion();

  return (
    <>
      {/* Hero Section */}
      <section
        id="hero"
        data-section="hero"
        data-webild-section="Hero"
        className="relative bg-[#FFFFFF] pt-14 pb-16 lg:pt-24 lg:pb-24"
      >
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-9">
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="text-[length:var(--text-label)] font-medium uppercase tracking-[0.18em] text-[#777777]"
              >
                {COMPANY.tagline}
              </motion.p>

              <motion.h1
                initial={reduce ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6 max-w-[18ch] text-[length:var(--text-display)] font-medium leading-[1.02] tracking-[-0.04em] text-[#000000]"
              >
                {COMPANY.heroHeadline}
              </motion.h1>
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-start gap-6 lg:col-span-3 lg:pb-2"
            >
              <p className="text-[length:var(--text-body)] leading-relaxed text-[#777777]">
                Software, hardware, AI, and brand systems engineered with precision for lasting impact.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/contact"
                  className="btn-primary h-11 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <Link
                  to="/portfolio"
                  className="btn-secondary h-11 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                >
                  Explore Work
                </Link>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 lg:mt-16"
          >
            <ParallaxImage
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              priority
              offset={40}
              className="aspect-[16/9] w-full rounded-[var(--radius-image)] border border-[#E5E5E5] lg:aspect-[21/9]"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
              <span>{COMPANY.name}</span>
              <span>Web · Apps · IoT & AI · Branding · Research</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Company Introduction */}
      <section
        id="intro"
        data-section="intro"
        data-webild-section="Introduction"
        className="border-t border-[#E5E5E5] bg-[#F5F5F5] py-[var(--section-space)]"
      >
        <div className="mx-auto w-[var(--container)]">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <Reveal variant="fade">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Introduction
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal
                as="h2"
                words="A multidisciplinary technology partner built to turn ambitious concepts into dependable systems."
                stagger={0.03}
                className="text-[length:var(--text-h2)] font-medium leading-[1.15] tracking-[-0.025em] text-[#111111]"
              />
              <Reveal variant="up" delay={0.14}>
                <p className="mt-6 max-w-[44rem] text-[length:var(--text-body-lg)] leading-relaxed text-[#777777]">
                  Established in 2024, CEFABEX INNOVATIONS brings web engineering, custom applications, IoT hardware, applied AI, digital branding, and technical documentation into one focused practice.
                </p>
              </Reveal>
              <Reveal variant="up" delay={0.22} className="mt-8">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2 border-b border-[#111111] pb-1 text-[length:var(--text-small)] font-medium text-[#111111] transition-colors hover:border-[#777777] hover:text-[#777777]"
                >
                  <span>Read Our Story & 7-Stage Journey</span>
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Services (Exactly 5) */}
      <section
        id="services"
        data-section="services"
        data-webild-section="Services"
        className="border-t border-[#E5E5E5] bg-[#FFFFFF] py-[var(--section-space)]"
      >
        <div className="mx-auto w-[var(--container)]">
          <div className="flex flex-col items-start justify-between gap-6 border-b border-[#E5E5E5] pb-10 lg:flex-row lg:items-end">
            <div>
              <Reveal variant="fade">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Capabilities
                </p>
              </Reveal>
              <Reveal
                as="h2"
                words="Five Core Services"
                stagger={0.05}
                className="mt-4 text-[length:var(--text-h1)] font-medium tracking-[-0.03em] text-[#000000]"
              />
            </div>
            <Reveal variant="fade" delay={0.1}>
              <Link
                to="/services"
                className="btn-secondary h-11 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
              >
                All Services
              </Link>
            </Reveal>
          </div>

          <ul className="divide-y divide-[#E5E5E5]">
            {SERVICES.map((service, index) => (
              <li key={service.slug}>
                <Reveal variant="up" delay={index * 0.05}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group grid grid-cols-1 items-baseline gap-4 py-8 transition-colors duration-300 hover:bg-[#F5F5F5] sm:px-4 md:grid-cols-12 md:gap-6 lg:py-10"
                  >
                    <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-[#777777] md:col-span-1">
                      {service.number}
                    </span>
                    <h3 className="text-[length:var(--text-h2)] font-medium tracking-[-0.025em] text-[#111111] transition-transform duration-300 group-hover:translate-x-1 md:col-span-5">
                      {service.title}
                    </h3>
                    <p className="text-[length:var(--text-body)] leading-relaxed text-[#777777] md:col-span-5">
                      {service.summary}
                    </p>
                    <span className="inline-flex items-center justify-start md:col-span-1 md:justify-end">
                      <ArrowUpRight
                        className="size-5 text-[#111111] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </span>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured Real Projects */}
      <section
        id="portfolio"
        data-section="portfolio"
        data-webild-section="FeaturedProjects"
        className="border-t border-[#E5E5E5] bg-[#FFFFFF] py-[var(--section-space)]"
      >
        <div className="mx-auto w-[var(--container)]">
          <div className="flex flex-col items-start justify-between gap-6 pb-12 lg:flex-row lg:items-end">
            <div>
              <Reveal variant="fade">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Selected Work
                </p>
              </Reveal>
              <Reveal
                as="h2"
                words="Featured Projects"
                stagger={0.05}
                className="mt-4 text-[length:var(--text-h1)] font-medium tracking-[-0.03em] text-[#000000]"
              />
            </div>
            <Reveal variant="fade" delay={0.1}>
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2 border-b border-[#111111] pb-1 text-[length:var(--text-small)] font-medium text-[#111111] transition-colors hover:border-[#777777] hover:text-[#777777]"
              >
                <span>View Full Portfolio</span>
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
            {featuredProjects.map((project, index) => (
              <Reveal
                key={project.slug}
                variant="up"
                delay={(index % 2) * 0.08}
                className={index === 0 ? "md:col-span-2" : ""}
              >
                <Link
                  to={`/portfolio/${project.slug}`}
                  className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#000000]"
                >
                  <ParallaxImage
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    offset={28}
                    className={
                      index === 0
                        ? "aspect-[16/9] w-full rounded-[var(--radius-image)] border border-[#E5E5E5] lg:aspect-[21/9]"
                        : "aspect-[4/3] w-full rounded-[var(--radius-image)] border border-[#E5E5E5]"
                    }
                    imgClassName="group-hover:scale-[1.03]"
                  />
                  <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#E5E5E5] pb-5">
                    <div>
                      <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                        {project.category} · {project.label}
                      </p>
                      <h3 className="mt-2 text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-[#111111]">
                        {project.title}
                      </h3>
                      <p className="mt-2 max-w-[40rem] text-[length:var(--text-small)] leading-relaxed text-[#777777]">
                        {project.summary}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="mt-1 size-5 shrink-0 text-[#111111] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Approach: Understand the Need / Build the Solution / Create the Impact */}
      <section
        id="approach"
        data-section="approach"
        data-webild-section="Approach"
        className="border-t border-[#E5E5E5] bg-[#F5F5F5] py-[var(--section-space)]"
      >
        <div className="mx-auto w-[var(--container)]">
          <div className="max-w-[38rem]">
            <Reveal variant="fade">
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Methodology
              </p>
            </Reveal>
            <Reveal
              as="h2"
              words="A disciplined three-step approach."
              stagger={0.045}
              className="mt-4 text-[length:var(--text-h1)] font-medium tracking-[-0.03em] text-[#000000]"
            />
          </div>

          <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[var(--radius-card)] border border-[#E5E5E5] bg-[#E5E5E5] md:grid-cols-3">
            {APPROACH_STEPS.map((step, index) => (
              <Reveal
                key={step.number}
                variant="up"
                delay={index * 0.08}
                className="flex h-full flex-col justify-between bg-[#FFFFFF] p-8 lg:p-10"
              >
                <div>
                  <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-[#777777]">
                    {step.number}
                  </span>
                  <h3 className="mt-5 text-[length:var(--text-h2)] font-medium tracking-[-0.025em] text-[#000000]">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-[length:var(--text-body)] leading-relaxed text-[#777777]">
                    {step.description}
                  </p>
                </div>

                <ul className="mt-8 flex flex-col gap-2 border-t border-[#E5E5E5] pt-6">
                  {step.outputs.map((output) => (
                    <li key={output} className="text-[length:var(--text-small)] text-[#222222]">
                      {output}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Audience Sections */}
      <section
        id="audiences"
        data-section="audiences"
        data-webild-section="Audiences"
        className="border-t border-[#E5E5E5] bg-[#FFFFFF] py-[var(--section-space)]"
      >
        <div className="mx-auto w-[var(--container)]">
          <div className="flex flex-col items-start justify-between gap-6 pb-14 lg:flex-row lg:items-end">
            <div>
              <Reveal variant="fade">
                <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  Who We Work With
                </p>
              </Reveal>
              <Reveal
                as="h2"
                words="Structured for every stage of growth."
                stagger={0.04}
                className="mt-4 max-w-[18ch] text-[length:var(--text-h1)] font-medium tracking-[-0.03em] text-[#000000]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-12">
            {AUDIENCES.map((audience, index) => (
              <Reveal
                key={audience.title}
                variant="up"
                delay={(index % 3) * 0.06}
                className="flex h-full flex-col border-t border-[#111111] pt-6"
              >
                <span className="text-[length:var(--text-label)] font-medium tracking-[var(--label-tracking)] text-[#777777]">
                  {audience.number}
                </span>
                <h3 className="mt-4 text-[length:var(--text-h3)] font-medium leading-[1.2] tracking-[-0.02em] text-[#000000]">
                  {audience.title}
                </h3>
                <p className="mt-3 text-[length:var(--text-body)] leading-relaxed text-[#777777]">
                  {audience.description}
                </p>
                <ul className="mt-6 flex flex-col gap-2 text-[length:var(--text-small)] text-[#222222]">
                  {audience.engagements.map((item) => (
                    <li key={item} className="border-b border-[#E5E5E5] pb-2">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-6">
                  <Link
                    to={audience.linkTo}
                    className="group inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-[#111111] transition-colors hover:text-[#777777]"
                  >
                    <span>{audience.linkLabel}</span>
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner surface="muted" />
    </>
  );
}
