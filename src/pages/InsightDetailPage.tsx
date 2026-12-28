import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import Reveal from "@/components/kit/Reveal";
import PageHeader from "@/components/ui/PageHeader";
import ParallaxImage from "@/components/ui/ParallaxImage";
import CtaBanner from "@/components/ui/CtaBanner";
import { INSIGHTS } from "@/data/siteData";

export default function InsightDetailPage() {
  const { slug } = useParams();
  const article = INSIGHTS.find((item) => item.slug === slug);

  if (!article) {
    return <Navigate to="/insights" replace />;
  }

  const related = INSIGHTS.filter(
    (item) => item.slug !== article.slug && item.category === article.category,
  );
  const moreArticles =
    related.length > 0
      ? related
      : INSIGHTS.filter((item) => item.slug !== article.slug).slice(0, 2);

  return (
    <>
      <PageHeader
        eyebrow={article.category}
        title={article.title}
        description={article.summary}
        backLink={{ label: "Back to Insights", to: "/insights" }}
        meta={article.readTime}
      />

      <article className="bg-[#FFFFFF] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <ParallaxImage
            src={article.imageSrc}
            alt={article.imageAlt}
            priority
            offset={30}
            className="aspect-[16/9] w-full rounded-[var(--radius-image)] border border-[#E5E5E5] lg:aspect-[21/9]"
          />

          <div className="mx-auto mt-14 max-w-[46rem]">
            <div className="flex flex-col gap-6">
              {article.body.map((paragraph, index) => (
                <Reveal key={`${article.slug}-p-${index}`} variant="up" delay={Math.min(index * 0.05, 0.2)}>
                  <p className="text-[length:var(--text-body-lg)] leading-[1.75] text-[#222222]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal variant="up" delay={0.1} className="mt-12 rounded-[var(--radius-card)] border border-[#E5E5E5] bg-[#F5F5F5] p-8">
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                Key Takeaways
              </p>
              <ul className="mt-5 flex flex-col gap-3">
                {article.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[length:var(--text-small)] leading-relaxed text-[#111111]">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#000000]" strokeWidth={2} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </article>

      <section className="border-t border-[#E5E5E5] bg-[#FFFFFF] py-[var(--section-space)]">
        <div className="mx-auto w-[var(--container)]">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-10">
            <h2 className="text-[length:var(--text-h2)] font-medium text-[#000000]">
              Continue Reading
            </h2>
            <Link
              to="/insights"
              className="group inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-[#111111] hover:text-[#777777]"
            >
              <span>All Insights</span>
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {moreArticles.map((item) => (
              <Link
                key={item.slug}
                to={`/insights/${item.slug}`}
                className="group block rounded-[var(--radius-card)] border border-[#E5E5E5] bg-[#F5F5F5] p-6 transition-colors duration-300 hover:border-[#111111]"
              >
                <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                  {item.category} · {item.readTime}
                </p>
                <h3 className="mt-3 text-[length:var(--text-h3)] font-medium text-[#000000]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[length:var(--text-small)] leading-relaxed text-[#777777]">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner surface="muted" />
    </>
  );
}
