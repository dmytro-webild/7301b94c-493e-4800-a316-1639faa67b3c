"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(ScrollTrigger, SplitText);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type MarkerDirection = "left" | "right" | "up" | "down";

export interface HighlightMarkerRevealProps {
  title?: string;
  text?: string;
  tag?: "h1" | "h2" | "h3" | "p";
  direction?: MarkerDirection;
  color?: string;
  start?: string;
  stagger?: number;
  delay?: number;
  immediate?: boolean;
  fromEnd?: boolean;
  drawIn?: boolean;
  className?: string;
}

const directionMap = {
  right: { prop: "scaleX", origin: "right center", drawOrigin: "left center" },
  left: { prop: "scaleX", origin: "left center", drawOrigin: "right center" },
  up: { prop: "scaleY", origin: "center top", drawOrigin: "center bottom" },
  down: { prop: "scaleY", origin: "center bottom", drawOrigin: "center top" },
} as const;

const HighlightMarkerReveal = ({
  title,
  text,
  tag = "h2",
  direction = "right",
  color = "var(--primary)",
  start = "top 88%",
  stagger = 95,
  delay = 0,
  immediate = false,
  fromEnd = false,
  drawIn = true,
  className,
}: HighlightMarkerRevealProps) => {
  const ref = useRef<HTMLHeadingElement & HTMLParagraphElement>(null);
  const content = title ?? text ?? "";
  const isCentered = /(?:^|\s)text-center(?:\s|$)/.test(className ?? "");
  const isRight = /(?:^|\s)text-right(?:\s|$)/.test(className ?? "");
  const alignClass = isCentered ? "mx-auto" : isRight ? "ml-auto" : "";

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !content) return;
      const dir = directionMap[direction];
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        let tl: gsap.core.Timeline | null = null;
        let st: ScrollTrigger | null = null;
        const split = SplitText.create(el, {
          type: "lines",
          linesClass: `relative block w-fit overflow-hidden mt-[-0.04em] mb-[-0.14em] pb-[0.14em] ${alignClass}`,
          autoSplit: true,
          onSplit(self) {
            tl?.kill();
            st?.kill();
            el.querySelectorAll("[data-marker-bar]").forEach((bar) => bar.remove());
            const lines = self.lines as HTMLElement[];
            const timeline = gsap.timeline({ paused: !immediate, delay: immediate ? delay : 0 });
            lines.forEach((line, i) => {
              const bar = document.createElement("div");
              bar.setAttribute("data-marker-bar", "");
              bar.className = "pointer-events-none absolute inset-x-[-0.03em] inset-y-[-0.02em] z-[1]";
              Object.assign(bar.style, { backgroundColor: color, transformOrigin: dir.origin });
              line.appendChild(bar);
              const index = fromEnd ? lines.length - 1 - i : i;
              const at = (immediate ? 0 : delay) + index * (stagger / 1000);
              if (drawIn) {
                gsap.set(line, { color: "transparent" });
                gsap.set(bar, { [dir.prop]: 0, transformOrigin: dir.drawOrigin });
                timeline.to(bar, { [dir.prop]: 1, duration: 0.42, ease: "expo.out" }, at);
                timeline.set(line, { clearProps: "color" }, at + 0.42);
                timeline.set(bar, { transformOrigin: dir.origin }, at + 0.42);
              }
              timeline.to(
                bar,
                { [dir.prop]: 0, duration: 0.54, ease: "power3.inOut" },
                drawIn ? at + 0.44 : at,
              );
            });
            tl = timeline;
            if (!immediate) {
              st = ScrollTrigger.create({
                trigger: el,
                start,
                once: true,
                onEnter: () => timeline.play(),
              });
            }
          },
        });
        return () => {
          tl?.kill();
          st?.kill();
          split.revert();
          el.querySelectorAll("[data-marker-bar]").forEach((bar) => bar.remove());
        };
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [content, direction, color, start, stagger, delay, immediate, fromEnd, drawIn, alignClass] },
  );

  const Tag = tag;

  return (
    <Tag ref={ref} className={cn("m-0", className)}>
      {content}
    </Tag>
  );
};

export default HighlightMarkerReveal;
