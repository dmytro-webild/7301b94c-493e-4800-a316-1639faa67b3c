import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import ParallaxImage from "@/components/ui/ParallaxImage";
import CtaBanner from "@/components/ui/CtaBanner";
import {
  PORTFOLIO_CATEGORIES,
  PROJECTS,
  type PortfolioCategory,
} from "@/data/siteData";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>("All");
  const reduce = useReducedMotion();

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Real systems. Built across disciplines."
        description="Selected work from CEFABEX INNOVATIONS across web platforms, custom applications, IoT and AI hardware, branding, and technical documentation."
        meta={`${String(filteredProjects.length).padStart(2, "0")} Case Studies`}
      />

      <section className="bg-[#FFFFFF] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          {/* Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="flex flex-wrap items-center gap-2 border-b border-[#E5E5E5] pb-8"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-[var(--radius-button)] px-4 py-2.5 text-[length:var(--text-small)] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000] ${
                    active
                      ? "text-[#FFFFFF]"
                      : "border border-[#E5E5E5] bg-[#FFFFFF] text-[#777777] hover:border-[#111111] hover:text-[#111111]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolio-filter-pill"
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                      className="absolute inset-0 rounded-[var(--radius-button)] bg-[#000000]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="mt-12 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.article
                  key={project.slug}
                  layout
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={`/portfolio/${project.slug}`}
                    className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#000000]"
                  >
                    <ParallaxImage
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      offset={22}
                      className="aspect-[4/3] w-full rounded-[var(--radius-image)] border border-[#E5E5E5]"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                    <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#E5E5E5] pb-5">
                      <div>
                        <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                          {project.category} · {project.label}
                        </p>
                        <h2 className="mt-2 text-[length:var(--text-h3)] font-medium tracking-[-0.02em] text-[#000000]">
                          {project.title}
                        </h2>
                        <p className="mt-2 text-[length:var(--text-small)] leading-relaxed text-[#777777]">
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
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CtaBanner
        eyebrow="Build With Us"
        title="Planning a project in software, IoT, AI, or branding?"
        surface="muted"
      />
    </>
  );
}
