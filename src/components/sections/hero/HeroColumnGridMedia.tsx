import { motion, useReducedMotion, useTransform, type MotionValue } from "motion/react";
import ShapeMaskZoom from "@/components/animation/ShapeMaskZoom";
import HighlightMarkerReveal from "@/components/library/osmo/text/HighlightMarkerReveal";
import HydraArrowPill from "@/components/kit/HydraArrowPill";

type Cta = { text: string; href?: string };

type HeroColumnGridMediaProps = {
  title?: string;
  description?: string;
  primaryButton?: Cta;
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  lines?: boolean;
  scrollHint?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EASE_OUT = [0.19, 1, 0.22, 1] as const;
const range = (v: number, from: number, to: number) => Math.min(1, Math.max(0, (v - from) / (to - from)));

const HeroOverlay = ({
  progress,
  title,
  description,
  primaryButton,
  scrollHint,
  introDelay,
  reduce,
}: {
  progress: MotionValue<number>;
  title: string;
  description: string;
  primaryButton?: Cta;
  scrollHint: string;
  introDelay: number;
  reduce: boolean;
}) => {
  const out = useTransform(progress, (v) => range(v, 0.02, 0.22));
  const opacity = useTransform(out, (v) => (reduce ? 1 : 1 - v));
  const topY = useTransform(out, (v) => (reduce ? "0rem" : `${-v * 2.75}rem`));
  const bottomY = useTransform(out, (v) => (reduce ? "0rem" : `${v * 2.75}rem`));
  const ctaPointerEvents = useTransform(out, (v) => (!reduce && v > 0.5 ? "none" : "auto"));
  const ink = reduce ? "text-white" : "text-foreground";
  const subInk = reduce ? "text-white/90" : "text-muted-foreground";
  const markerColor = reduce ? "#ffffff" : "var(--primary)";

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: "1rem" },
          animate: { opacity: 1, y: "0rem" },
          transition: { duration: 0.9, ease: EASE_OUT, delay },
        };

  return (
    <div className="mx-auto flex h-full w-[var(--container)] flex-col items-center justify-between pb-[clamp(2rem,4.5svh,3.5rem)] pt-[clamp(5.5rem,11svh,7.5rem)] text-center">
      <motion.div style={{ opacity, y: topY }} className="flex w-full max-w-[46rem] flex-col items-center">
        <HighlightMarkerReveal
          tag="h1"
          text={title}
          immediate
          delay={introDelay}
          stagger={90}
          color={markerColor}
          className={`w-full text-balance text-center font-[family-name:var(--font-heading)] text-[length:clamp(2.1rem,1.4rem+2.8vw,4.15rem)] leading-[1.06] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)] ${ink}`}
        />
      </motion.div>

      <motion.div style={{ opacity, y: bottomY }} className="flex w-full max-w-[34rem] flex-col items-center gap-[1.125rem]">
        {description && (
          <motion.p
            {...rise(introDelay + 0.2)}
            className={`m-0 text-balance text-[length:var(--text-body)] leading-[1.45] tracking-[-0.015em] ${subInk}`}
          >
            {description}
          </motion.p>
        )}
        {primaryButton && (
          <motion.div {...rise(introDelay + 0.32)} style={{ pointerEvents: ctaPointerEvents }}>
            <HydraArrowPill text={primaryButton.text} href={primaryButton.href} tone={reduce ? "lime" : "deep"} />
          </motion.div>
        )}
        {scrollHint && (
          <motion.p
            {...rise(introDelay + 0.5)}
            className={`m-0 font-mono text-[length:var(--text-label)] uppercase leading-[1.2] ${subInk}`}
          >
            {scrollHint}
          </motion.p>
        )}
      </motion.div>
    </div>
  );
};

const HeroColumnGridMedia = ({
  title = "Ideas Have Potential. We Make Them Reality.",
  description = "BUILD. REACH. GROW. Software, IoT, and AI systems engineered to turn ambitious concepts into reliable global products.",
  primaryButton = { text: "Start Your Project", href: "#contact-visit-columns" },
  imageSrc,
  imageAlt = "",
  videoSrc,
  scrollHint = "",
  introDelay = 0,
  ariaLabel,
  className = "",
}: HeroColumnGridMediaProps) => {
  const reduce = Boolean(useReducedMotion());

  return (
    <section aria-label={ariaLabel || "Hero section"} data-scene className={`relative w-full bg-background text-foreground ${className}`}>
      <ShapeMaskZoom
        imageSrc={imageSrc}
        imageAlt={imageAlt}
        videoSrc={videoSrc}
        marqueeText="CEFABEX INNOVATIONS"
        shape="star4"
        variant="short"
        overlay={(progress) => (
          <HeroOverlay
            progress={progress}
            title={title}
            description={description}
            primaryButton={primaryButton}
            scrollHint={scrollHint}
            introDelay={introDelay}
            reduce={reduce}
          />
        )}
      />
    </section>
  );
};

export default HeroColumnGridMedia;
