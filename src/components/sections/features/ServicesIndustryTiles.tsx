import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import HighlightMarkerReveal from "@/components/library/osmo/text/HighlightMarkerReveal";
import PartingStripList, { type PartingStripPhoto } from "@/components/showcase/PartingStripList";
import HydraArrowPill from "@/components/kit/HydraArrowPill";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type Industry = {
  title: string;
  description?: string;
  facts?: string[];
  imageSrc?: string;
  imageAlt?: string;
  stripPhotos?: PartingStripPhoto[];
  href?: string;
};

type ServicesIndustryTilesProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Industry[];
  linkText?: string;
  headingTag?: "h1" | "h2";
  immediateHeading?: boolean;
  ariaLabel?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const ServicesIndustryTiles = ({
  label,
  title = "Integrated Solutions",
  description,
  items = [],
  linkText = "Enquire now",
  headingTag = "h2",
  immediateHeading = false,
  ariaLabel,
  className,
}: ServicesIndustryTilesProps) => {
  const reduce = useReducedMotion() ?? false;
  const kit = useKitMotion();

  const stripItems = items.map((item) => {
    const photos: PartingStripPhoto[] =
      item.stripPhotos && item.stripPhotos.length > 0
        ? item.stripPhotos
        : item.imageSrc
          ? [{ src: item.imageSrc, ratio: 1.2 }]
          : [];
    return {
      label: item.title,
      href: item.href,
      photos,
    };
  });

  const hasDetails = items.some((item) => item.description || (item.facts && item.facts.length > 0));

  return (
    <section
      aria-label={ariaLabel ?? title ?? "Services"}
      className={cn("relative overflow-x-clip bg-background py-[var(--section-space)] text-foreground", className)}
    >
      {(label || title || description) && (
        <div className="mx-auto w-[var(--container)]">
          <div className="flex flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)] lg:flex-row lg:items-end lg:justify-between">
            <div className="flex w-full min-w-0 flex-col items-start gap-[clamp(1rem,1.6vw,1.5rem)]">
              {label && (
                <motion.div
                  initial={reduce ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: kit.fast, ease: kit.easeInOut }}
                  className="origin-left bg-accent px-[0.5rem] py-[0.25rem] text-accent-foreground"
                >
                  <motion.p
                    initial={reduce ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: kit.fast, delay: kit.fast }}
                    className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] uppercase"
                  >
                    {label}
                  </motion.p>
                </motion.div>
              )}
              {title && (
                <HighlightMarkerReveal
                  tag={headingTag}
                  text={title}
                  immediate={immediateHeading}
                  color="var(--primary)"
                  className="max-w-[14em] text-balance text-[length:var(--text-h2)] leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
                />
              )}
            </div>
            {description && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: kit.base, ease: kit.ease, delay: 0.1 }}
                className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.5] text-muted-foreground lg:max-w-[22rem]"
              >
                {description}
              </motion.p>
            )}
          </div>
        </div>
      )}

      {stripItems.length > 0 && (
        <div className="mt-[clamp(1.5rem,3vw,3rem)] w-full">
          <PartingStripList items={stripItems} ariaLabel={title ?? "Services"} />
        </div>
      )}

      {hasDetails && (
        <ul className="mx-auto mt-[clamp(2rem,4vw,4rem)] grid w-[var(--container)] grid-cols-1 gap-[0.5rem] md:grid-cols-2 xl:grid-cols-4">
          {items.map((item, index) => {
            const isLastOdd = index === items.length - 1 && items.length % 2 === 1;
            const spansXl = index === items.length - 1 && items.length % 4 === 3;
            return (
            <motion.li
              key={item.title}
              initial={reduce ? false : { opacity: 0, y: "1.25rem" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: kit.base, ease: kit.ease, delay: (index % 4) * 0.06 }}
              className={cn(
                "kit-card flex flex-col justify-between gap-[1.5rem] border border-border p-[1.5rem]",
                isLastOdd && "md:col-span-2",
                spansXl && "xl:col-span-2",
              )}
            >
              <div className="flex flex-col gap-[0.75rem]">
                <div className="flex items-baseline justify-between gap-[0.75rem]">
                  <h3 className="m-0 text-balance font-[family-name:var(--font-heading)] text-[length:var(--text-body-lg)] leading-[1.2] tracking-[-0.03em] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">
                    {item.title}
                  </h3>
                  <p aria-hidden="true" className="m-0 shrink-0 font-mono text-[length:var(--text-label)] tabular-nums text-muted-foreground">
                    {pad(index + 1)}
                  </p>
                </div>
                {item.description && (
                  <p className="m-0 text-balance text-[length:var(--text-small)] leading-[1.45] text-muted-foreground">
                    {item.description}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-[1.25rem]">
                {item.facts && item.facts.length > 0 && (
                  <ul className="flex flex-col border-t border-border">
                    {item.facts.map((fact) => (
                      <li key={fact} className="border-b border-border py-[0.5rem]">
                        <p className="m-0 text-[length:var(--text-small)] leading-[1.35] text-foreground">{fact}</p>
                      </li>
                    ))}
                  </ul>
                )}
                {item.href && <HydraArrowPill text={linkText} href={item.href} tone="deep" className="self-start" />}
              </div>
            </motion.li>
          );
          })}
        </ul>
      )}
    </section>
  );
};

export default ServicesIndustryTiles;
