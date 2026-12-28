import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Reveal from "@/components/kit/Reveal";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  backLink?: { label: string; to: string };
  meta?: string;
};

export default function PageHeader({ eyebrow, title, description, backLink, meta }: PageHeaderProps) {
  return (
    <section className="border-b border-[#E5E5E5] bg-[#FFFFFF] pt-28 pb-14 lg:pt-36 lg:pb-20">
      <div className="mx-auto w-[var(--container)]">
        {backLink && (
          <Reveal variant="fade" className="mb-8">
            <Link
              to={backLink.to}
              className="group inline-flex items-center gap-2 text-[length:var(--text-small)] font-medium text-[#777777] transition-colors duration-300 hover:text-[#000000]"
            >
              <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" strokeWidth={1.75} aria-hidden="true" />
              <span>{backLink.label}</span>
            </Link>
          </Reveal>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <Reveal variant="fade">
            <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
              {eyebrow}
            </p>
          </Reveal>
          {meta && (
            <Reveal variant="fade" delay={0.05}>
              <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-[#777777]">
                {meta}
              </p>
            </Reveal>
          )}
        </div>

        <Reveal
          as="h1"
          words={title}
          stagger={0.045}
          className="mt-5 max-w-[18ch] text-[length:var(--text-display)] font-medium leading-[1.04] tracking-[-0.035em] text-[#000000]"
        />

        {description && (
          <Reveal variant="up" delay={0.18}>
            <p className="mt-6 max-w-[42rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-[#777777]">
              {description}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
