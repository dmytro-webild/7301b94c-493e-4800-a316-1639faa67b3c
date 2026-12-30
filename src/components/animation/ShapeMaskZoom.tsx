"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { videoCors } from "@/components/kit/useVideoInk";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type MaskShape = "star4" | "circle" | "arch" | "diamond";

type ShapeMaskZoomItem = { title: string; description?: string; imageSrc?: string; imageAlt?: string };

export interface ShapeMaskZoomProps {
  imageSrc?: string;
  imageAlt?: string;
  videoSrc?: string;
  marqueeText?: string;
  shape?: MaskShape;
  variant?: "short" | "cards";
  items?: ShapeMaskZoomItem[];
  overlay?: ReactNode | ((progress: MotionValue<number>) => ReactNode);
  children?: ReactNode;
  className?: string;
}

const SHAPES: Record<MaskShape, string> = {
  star4: '<path d="M50 0Q58 42 100 50Q58 58 50 100Q42 58 0 50Q42 42 50 0Z"/>',
  circle: '<circle cx="50" cy="50" r="50"/>',
  arch: '<path d="M0 100V50A50 50 0 0 1 100 50V100Z"/>',
  diamond: '<path d="M50 0L100 50L50 100L0 50Z"/>',
};

const END_SIZE: Record<MaskShape, string> = {
  star4: "((100vw + 100svh) * 1.56)",
  circle: "(hypot(100vw, 100svh) * 1.02)",
  arch: "(hypot(100vw, 100svh) * 1.02)",
  diamond: "((100vw + 100svh) * 1.02)",
};

const maskUrl = (shape: MaskShape) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${SHAPES[shape]}</svg>`)}")`;

const easeIn = (t: number) => Math.pow(t, 2.5);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const range = (value: number, from: number, to: number) => Math.min(1, Math.max(0, (value - from) / (to - from)));

const START_SIZE = "min(16rem, 46vw)";

const TIMING = {
  short: { height: "h-[210svh]", growEnd: 0.92, cardStart: 0.92, cardEnd: 1 },
  cards: { height: "h-[260svh]", growEnd: 0.5, cardStart: 0.5, cardEnd: 0.82 },
};

const Card = ({
  item,
  index,
  progress,
  start,
  end,
}: {
  item: ShapeMaskZoomItem;
  index: number;
  progress: MotionValue<number>;
  start: number;
  end: number;
}) => {
  const from = start + index * 0.06;
  const to = Math.min(1, end + index * 0.06);
  const y = useTransform(progress, (value) => `${(1 - easeOut(range(value, from, to))) * 110}svh`);
  return (
    <motion.div
      style={{ y }}
      className="flex w-full flex-row gap-4 overflow-hidden rounded-[var(--radius-card)] border border-border bg-card p-3 text-card-foreground will-change-transform md:flex-1 md:flex-col md:p-4"
    >
      {item.imageSrc && (
        <img
          src={item.imageSrc}
          alt={item.imageAlt ?? ""}
          loading="lazy"
          className="aspect-square w-24 shrink-0 rounded-[var(--radius-image)] object-cover md:aspect-[4/3] md:w-full"
        />
      )}
      <div className="flex flex-col justify-center gap-1 md:gap-2 md:px-1 md:pb-2">
        <h3 className="text-[length:var(--text-h3)] leading-[1.15] md:text-[length:var(--text-body-lg)]">{item.title}</h3>
        {item.description && <p className="text-[length:var(--text-small)] text-muted-foreground">{item.description}</p>}
      </div>
    </motion.div>
  );
};

const ShapeMaskZoom = ({
  imageSrc,
  imageAlt = "",
  videoSrc,
  marqueeText = "",
  shape = "star4",
  variant = "short",
  items = [],
  overlay,
  children,
  className = "",
}: ShapeMaskZoomProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const mask = maskUrl(shape);
  const timing = TIMING[variant];
  const withCards = variant === "cards";

  const grow = useTransform(scrollYProgress, (value) => easeIn(range(value, 0, timing.growEnd)));
  const maskSize = useTransform(grow, (value) => `calc(${START_SIZE} + (${END_SIZE[shape]} - ${START_SIZE}) * ${value.toFixed(4)})`);
  const maskImage = useTransform(scrollYProgress, (value) => (value >= timing.growEnd ? "none" : mask));
  const imageScale = useTransform(scrollYProgress, (value) => 1.04 + value * 0.12);
  const dim = useTransform(scrollYProgress, (value) => (withCards ? range(value, timing.cardStart, timing.cardEnd) * 0.45 : range(value, 0.35, 0.9) * 0.3));
  const childY = useTransform(scrollYProgress, (value) => `${(1 - easeOut(range(value, timing.cardStart, timing.cardEnd))) * 110}svh`);

  const words = Array.from({ length: 4 }, (_, index) => (
    <p key={`${marqueeText}-${index}`} className="m-0 shrink-0 pr-[0.45em]">
      {marqueeText}
    </p>
  ));

  const renderedOverlay = typeof overlay === "function" ? overlay(scrollYProgress) : overlay;

  const staticCards = children ?? (
    <div className="flex w-[var(--container)] flex-col gap-3 md:flex-row md:gap-6">
      {items.map((item) => (
        <div
          key={item.title}
          className="flex w-full flex-row gap-4 overflow-hidden rounded-[var(--radius-card)] border border-border bg-card p-3 text-card-foreground md:flex-1 md:flex-col md:p-4"
        >
          {item.imageSrc && (
            <img
              src={item.imageSrc}
              alt={item.imageAlt ?? ""}
              loading="lazy"
              className="aspect-square w-24 shrink-0 rounded-[var(--radius-image)] object-cover md:aspect-[4/3] md:w-full"
            />
          )}
          <div className="flex flex-col justify-center gap-1 md:gap-2 md:px-1 md:pb-2">
            <h3 className="text-[length:var(--text-h3)] leading-[1.15]">{item.title}</h3>
            {item.description && <p className="text-[length:var(--text-small)] text-muted-foreground">{item.description}</p>}
          </div>
        </div>
      ))}
    </div>
  );

  if (reduce) {
    return (
      <div className={cn("relative grid min-h-svh w-full place-items-center overflow-hidden bg-background p-6", className)}>
        {videoSrc ? (
          <video
            src={videoSrc}
            poster={imageSrc}
            crossOrigin={videoCors(videoSrc)}
            aria-label={imageAlt || undefined}
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          imageSrc && <img src={imageSrc} alt={imageAlt} loading="eager" className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
        {renderedOverlay && <div className="relative z-10 flex h-full w-full flex-col">{renderedOverlay}</div>}
        {withCards && <div className="relative flex w-full justify-center">{staticCards}</div>}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("relative w-full", timing.height, className)}>
      <div className="sticky top-0 h-svh w-full overflow-hidden bg-background">
        {marqueeText && (
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center overflow-hidden">
              <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 32, ease: "linear", repeat: Infinity }}
                className="flex shrink-0 whitespace-nowrap font-[family-name:var(--font-heading)] text-[18vw] uppercase leading-none tracking-[var(--heading-tracking)] text-foreground/[0.06] md:text-[13vw]"
              >
                {words}
                {words}
              </motion.div>
            </div>
            <p className="sr-only">{marqueeText}</p>
          </>
        )}

        <motion.div
          style={{
            maskImage,
            WebkitMaskImage: maskImage,
            maskSize,
            WebkitMaskSize: maskSize,
            maskPosition: "center",
            WebkitMaskPosition: "center",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
          }}
          className="absolute inset-0 z-[1] overflow-hidden"
        >
          {videoSrc ? (
            <motion.video
              src={videoSrc}
              poster={imageSrc}
              crossOrigin={videoCors(videoSrc)}
              aria-label={imageAlt || undefined}
              autoPlay
              muted
              loop
              playsInline
              style={{ scale: imageScale }}
              className="absolute inset-0 h-full w-full object-cover will-change-transform"
            />
          ) : (
            imageSrc && (
              <motion.img
                src={imageSrc}
                alt={imageAlt}
                loading="eager"
                style={{ scale: imageScale }}
                className="absolute inset-0 h-full w-full object-cover will-change-transform"
              />
            )
          )}
          <motion.div aria-hidden="true" style={{ opacity: dim }} className="absolute inset-0 bg-black" />
        </motion.div>

        {renderedOverlay && <div className="pointer-events-none absolute inset-0 z-[2] flex flex-col">{renderedOverlay}</div>}

        {withCards &&
          (children ? (
            <motion.div style={{ y: childY }} className="absolute inset-0 z-[3] flex items-center justify-center p-4 will-change-transform md:p-8">
              {children}
            </motion.div>
          ) : (
            <div className="absolute inset-0 z-[3] flex items-center justify-center">
              <div className="flex w-[var(--container)] flex-col gap-3 md:flex-row md:gap-6">
                {items.map((item, index) => (
                  <Card key={item.title} item={item} index={index} progress={scrollYProgress} start={timing.cardStart} end={timing.cardEnd} />
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default ShapeMaskZoom;
