import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import SpiralCardColumn from "@/components/animation/SpiralCardColumn";
import HighlightMarkerReveal from "@/components/library/osmo/text/HighlightMarkerReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";
import SmartLink from "@/components/kit/SmartLink";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Project = { title: string; imageSrc: string; imageAlt?: string; href?: string };

type GalleryProjectTrackProps = {
  title?: string;
  items?: Project[];
  hoverLabel?: string;
  button?: { text: string; href: string };
  headingTag?: "h1" | "h2";
  immediateHeading?: boolean;
  ariaLabel?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const GalleryProjectTrack = ({
  title = "Selected Projects",
  items = [],
  button = { text: "Start a project", href: "/contact" },
  headingTag = "h2",
  immediateHeading = false,
  ariaLabel,
  className,
}: GalleryProjectTrackProps) => {
  const reduce = Boolean(useReducedMotion());
  const kit = useKitMotion();

  return (
    <section
      data-scene
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col items-start gap-[1.25rem] lg:flex-row lg:items-end lg:justify-between">
        <HighlightMarkerReveal
          text={title}
          tag={headingTag}
          immediate={immediateHeading}
          color="var(--primary)"
          className="max-w-[14em] text-balance text-[length:var(--text-h2)] leading-[1.1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
        />
        {button && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: "1rem" }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.15 }}
            className="shrink-0"
          >
            <HydraArrowPill text={button.text} href={button.href} tone="deep" />
          </motion.div>
        )}
      </div>

      {items.length > 0 && (
        <div className="mt-[clamp(1.5rem,3vw,2.5rem)] w-full">
          <SpiralCardColumn
            items={items.map((item) => ({
              imageSrc: item.imageSrc,
              imageAlt: item.imageAlt ?? item.title,
              title: item.title,
              href: item.href,
            }))}
            edgeBlur
            stillOnReducedMotion
          />
        </div>
      )}

      {items.length > 0 && (
        <ul className="mx-auto mt-[clamp(1.5rem,3vw,2.5rem)] grid w-[var(--container)] grid-cols-1 border-t border-border sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, index) => (
            <li
              key={item.title}
              className="flex items-baseline justify-between gap-[1rem] border-b border-border py-[0.875rem] sm:odd:pr-[1.5rem] lg:pr-[1.5rem]"
            >
              {item.href ? (
                <SmartLink
                  href={item.href}
                  className="text-balance font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.35] tracking-[-0.02em] text-foreground transition-opacity hover:opacity-60"
                >
                  {item.title}
                </SmartLink>
              ) : (
                <p className="m-0 text-balance font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.35] tracking-[-0.02em] text-foreground">
                  {item.title}
                </p>
              )}
              <p aria-hidden="true" className="m-0 shrink-0 font-mono text-[length:var(--text-label)] tabular-nums text-muted-foreground">
                {pad(index + 1)}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default GalleryProjectTrack;
