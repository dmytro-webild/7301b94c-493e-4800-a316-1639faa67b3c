import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/kit/Reveal";
import { COMPANY } from "@/data/siteData";

type CtaBannerProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  surface?: "white" | "muted";
};

export default function CtaBanner({
  eyebrow = "Start a Conversation",
  title = "Have an idea ready to take shape?",
  description = "Share your goals across web, software, IoT, AI, branding, or technical documentation. We respond directly to every inquiry.",
  primaryLabel = "Start Your Project",
  primaryTo = "/contact",
  surface = "muted",
}: CtaBannerProps) {
  return (
    <section
      className={
        surface === "muted"
          ? "border-t border-[#E5E5E5] bg-[#F5F5F5] py-[var(--section-space)]"
          : "border-t border-[#E5E5E5] bg-[#FFFFFF] py-[var(--section-space)]"
      }
    >
      <div className="mx-auto w-[var(--container)]">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <div className="max-w-[42rem]">
            <Reveal variant="fade">
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#777777]">
                {eyebrow}
              </p>
            </Reveal>
            <Reveal
              as="h2"
              words={title}
              stagger={0.04}
              className="mt-4 text-[length:var(--text-h1)] font-medium leading-[1.06] tracking-[-0.03em] text-[#000000]"
            />
            <Reveal variant="up" delay={0.14}>
              <p className="mt-5 max-w-[36rem] text-[length:var(--text-body-lg)] leading-relaxed text-[#777777]">
                {description}
              </p>
            </Reveal>
          </div>

          <Reveal variant="up" delay={0.2} className="flex flex-wrap items-center gap-3">
            <Link
              to={primaryTo}
              className="btn-primary h-12 rounded-[var(--radius-button)] px-6 text-[length:var(--text-small)]"
            >
              <span>{primaryLabel}</span>
              <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
            <a
              href={COMPANY.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary h-12 rounded-[var(--radius-button)] px-6 text-[length:var(--text-small)]"
            >
              WhatsApp
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
