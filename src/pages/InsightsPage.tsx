import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import ParallaxImage from "@/components/ui/ParallaxImage";
import CtaBanner from "@/components/ui/CtaBanner";
import {
  INSIGHT_CATEGORIES,
  INSIGHTS,
  type InsightCategory,
} from "@/data/siteData";

export default function InsightsPage() {
  const [activeCategory, setActiveCategory] = useState<InsightCategory>("All");
  const reduce = useReducedMotion();

  const filteredArticles =
    activeCategory === "All"
      ? INSIGHTS
      : INSIGHTS.filter((article) => article.category === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="Insights"
        title="Perspectives on engineering, design, and careers."
        description="Structured notes from CEFABEX INNOVATIONS covering web architecture, IoT and AI systems, brand discipline, IEEE formatting, and ATS-ready career documents."
        meta={`${String(filteredArticles.length).padStart(2, "0")} Articles`}
      />

      <section className="bg-[#FFFFFF] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          {/* Category Filter */}
          <div
            role="tablist"
            aria-label="Filter insights by topic"
            className="flex flex-wrap items-center gap-2 border-b border-[#E5E5E5] pb-8"
          >
            {INSIGHT_CATEGORIES.map((category) => {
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
                      layoutId="insights-filter-pill"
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

          <motion.div
            layout
            className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:gap-x-10"
          >
            <AnimatePresence mode="popLayout">
              {filteredArticles.map((article) => (
                <motion.article
                  key={article.slug}
                  layout
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={`/insights/${article.slug}`}
                    className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#000000]"
                  >
                    <ParallaxImage
                      src={article.imageSrc}
                      alt={article.imageAlt}
                      offset={18}
                      className="aspect-[16/10] w-full rounded-[var(--radius-image)] border border-[#E5E5E5]"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                    <div className="mt-5 flex flex-1 flex-col border-b border-[#E5E5E5] pb-6">
                      <div className="flex items-center justify-between gap-4 text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                        <span>{article.category}</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h2 className="mt-3 text-[length:var(--text-h3)] font-medium leading-snug tracking-[-0.02em] text-[#000000]">
                        {article.title}
                      </h2>
                      <p className="mt-3 text-[length:var(--text-small)] leading-relaxed text-[#777777]">
                        {article.summary}
                      </p>
                      <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[length:var(--text-small)] font-medium text-[#111111]">
                        <span>Read Article</span>
                        <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CtaBanner surface="muted" />
    </>
  );
}
