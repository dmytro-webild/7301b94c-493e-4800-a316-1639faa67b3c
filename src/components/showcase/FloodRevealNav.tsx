"use client";

import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import gsap from "gsap";
import { motion, useReducedMotion } from "motion/react";
import SmartLink from "@/components/kit/SmartLink";

export type FloodSection = {
  label: string;
  imageSrc: string;
  imagePosition?: string;
  links: { label: string; href: string }[];
};

export type FloodRevealNavProps = {
  sections: FloodSection[];
  cta?: { label: string; href: string };
  homeHref?: string;
  brandName?: string;
  introDelay?: number;
  className?: string;
  ariaLabel?: string;
};

const EASE_OUT = [0.19, 1, 0.22, 1] as const;

const FloodRevealNav = ({
  sections,
  cta,
  homeHref = "/",
  brandName,
  introDelay = 0,
  className = "",
  ariaLabel = "Main navigation",
}: FloodRevealNavProps) => {
  const rootRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { pathname } = useLocation();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const controller = new AbortController();
    const signal = controller.signal;
    const body = root.querySelector<HTMLElement>("[data-body]");
    if (!body) return;
    const triggers = Array.from(root.querySelectorAll<HTMLElement>("[data-trigger]"));
    const sheets = Array.from(root.querySelectorAll<HTMLElement>("[data-sheet]"));
    const covers = sheets
      .map((sheet) => sheet.querySelector<HTMLElement>("[data-cover]"))
      .filter((el): el is HTMLElement => Boolean(el));
    const links = sheets
      .map((sheet) => sheet.querySelector<HTMLElement>("[data-links]"))
      .filter((el): el is HTMLElement => Boolean(el));
    const animOpts = { duration: isReduced ? 0 : 0.5, ease: "power3.out", overwrite: true } as const;
    const maskFeather = 64;
    const openDelay = 70;
    const closeDelay = 240;
    let active = -1;
    let stack: HTMLElement[] = [];
    let copies: HTMLElement[] = [];
    let layer = 1;
    let timer: number | undefined;
    let pointer = "";

    root.dataset.open = "false";
    triggers.forEach((trigger) => trigger.setAttribute("aria-expanded", "false"));
    sheets.forEach((sheet) => {
      sheet.inert = true;
    });
    gsap.set(body, { height: 0 });
    gsap.set(covers, { scale: 1 });
    gsap.set(sheets, { autoAlpha: 0, clearProps: "maskImage,--reveal-radius,zIndex" });
    covers.forEach((cover) => {
      if (cover instanceof HTMLImageElement) cover.decode?.().catch(() => {});
    });

    const wait = (callback: () => void, delay: number) => {
      clearTimeout(timer);
      timer = window.setTimeout(callback, delay);
    };

    const contentHeight = (index: number) => {
      const style = getComputedStyle(sheets[index]);
      return parseFloat(style.paddingTop) + (links[index]?.offsetHeight ?? 0) + parseFloat(style.paddingBottom);
    };

    const openHeight = (index: number) => contentHeight(index) - (root.offsetHeight - body.offsetHeight);

    const circle = (index: number) => {
      const trigger = triggers[index].getBoundingClientRect();
      const sheet = sheets[index].getBoundingClientRect();
      const x = trigger.left + trigger.width / 2 - sheet.left;
      const y = trigger.top + trigger.height / 2 - sheet.top;
      const radius = Math.hypot(Math.max(x, sheet.width - x), Math.max(y, sheet.height - y));
      return {
        mask: `radial-gradient(circle at ${x}px ${y}px, #000 calc(var(--reveal-radius) - ${maskFeather}px), transparent var(--reveal-radius))`,
        radius: radius + maskFeather,
      };
    };

    const leaveCopy = (sheet: HTMLElement) => {
      const copy = sheet.cloneNode(true) as HTMLElement;
      copy.removeAttribute("id");
      copy.setAttribute("aria-hidden", "true");
      copy.inert = true;
      sheet.before(copy);
      copies.push(copy);
      stack[stack.indexOf(sheet)] = copy;
    };

    const removeCopies = () => {
      copies.forEach((copy) => copy.remove());
      copies = [];
    };

    const present = (index: number) => {
      const sheet = sheets[index];
      if (!sheet || stack.at(-1) === sheet) return;
      const opening = stack.length === 0;
      if (stack.includes(sheet)) leaveCopy(sheet);
      stack.push(sheet);
      if (covers[index]) {
        gsap.fromTo(covers[index], { scale: 1.12 }, { scale: 1, duration: isReduced ? 0 : 1.1, ease: "power3.out", overwrite: true });
      }

      if (opening || isReduced) {
        gsap.set(sheet, { zIndex: ++layer, clearProps: "maskImage,--reveal-radius" });
        gsap.fromTo(sheet, { autoAlpha: 0 }, { autoAlpha: 1, ...animOpts });
        if (isReduced) {
          removeCopies();
          stack = [sheet];
        }
        return;
      }

      const { mask, radius } = circle(index);
      gsap.set(sheet, { autoAlpha: 1, zIndex: ++layer, maskImage: mask, "--reveal-radius": "0px" });
      gsap.to(sheet, {
        "--reveal-radius": `${radius}px`,
        duration: 0.72,
        ease: "power3.out",
        overwrite: true,
        onComplete: () => {
          gsap.set(sheet, { clearProps: "maskImage,--reveal-radius" });
          if (stack.at(-1) !== sheet) return;
          removeCopies();
          stack = [sheet];
        },
      });
    };

    const clear = () => {
      removeCopies();
      stack = [];
      gsap.set(sheets, { autoAlpha: 0 });
    };

    const show = (index: number, { restoreFocus = false } = {}) => {
      clearTimeout(timer);
      if (index === active) return;
      const previous = active;
      active = index;
      root.dataset.open = String(index !== -1);
      triggers.forEach((trigger, i) => trigger.setAttribute("aria-expanded", String(i === index)));
      sheets.forEach((sheet, i) => {
        sheet.inert = i !== index;
      });

      if (index === -1) {
        gsap.to(body, { height: 0, duration: isReduced ? 0 : 0.42, ease: "power2.inOut", overwrite: true, onComplete: clear });
        if (restoreFocus && triggers[previous]) triggers[previous].focus();
        return;
      }

      present(index);
      gsap.to(body, { height: openHeight(index), ...animOpts });
    };

    triggers.forEach((trigger, index) => {
      trigger.addEventListener(
        "pointerenter",
        (event) => {
          if (event.pointerType !== "mouse") return;
          if (active === -1) wait(() => show(index), openDelay);
          else show(index);
        },
        { signal },
      );
      trigger.addEventListener(
        "pointerleave",
        (event) => {
          if (event.pointerType === "mouse" && active === -1) clearTimeout(timer);
        },
        { signal },
      );
      trigger.addEventListener(
        "click",
        () => {
          const hovered = pointer === "mouse";
          pointer = "";
          show(hovered || active !== index ? index : -1);
        },
        { signal },
      );
    });

    root.addEventListener(
      "pointerdown",
      (event) => {
        pointer = event.pointerType;
      },
      { signal },
    );
    root.addEventListener(
      "keydown",
      () => {
        pointer = "";
      },
      { signal },
    );
    root.addEventListener(
      "pointerenter",
      (event) => {
        if (event.pointerType === "mouse" && active !== -1) clearTimeout(timer);
      },
      { signal },
    );
    root.addEventListener(
      "pointerleave",
      (event) => {
        if (event.pointerType === "mouse" && active !== -1) wait(() => show(-1), closeDelay);
      },
      { signal },
    );
    root.addEventListener(
      "focusout",
      (event) => {
        if (active !== -1 && event.relatedTarget && !root.contains(event.relatedTarget as Node)) show(-1);
      },
      { signal },
    );
    root.querySelectorAll("[data-close]").forEach((link) => {
      link.addEventListener("click", () => show(-1), { signal });
    });
    document.addEventListener(
      "pointerdown",
      (event) => {
        if (active !== -1 && !root.contains(event.target as Node)) show(-1);
      },
      { signal },
    );
    document.addEventListener(
      "keydown",
      (event) => {
        if (active === -1 || event.key !== "Escape") return;
        show(-1, { restoreFocus: root.contains(document.activeElement) });
      },
      { signal },
    );

    const resizeSheets = () => {
      const height = Math.max(...sheets.map((_, index) => contentHeight(index)));
      root.style.setProperty("--sheet-height", `${height}px`);
      if (active !== -1) gsap.to(body, { height: openHeight(active), ...animOpts });
    };

    const resize = new ResizeObserver(resizeSheets);
    links.forEach((list) => resize.observe(list));
    resizeSheets();

    return () => {
      controller.abort();
      resize.disconnect();
      clearTimeout(timer);
      gsap.killTweensOf([body, ...sheets, ...covers]);
      removeCopies();
      root.style.removeProperty("--sheet-height");
    };
  }, [sections]);

  return (
    <motion.nav
      ref={rootRef}
      aria-label={ariaLabel}
      data-open="false"
      initial={reduce ? false : { opacity: 0, y: "-0.75rem" }}
      animate={{ opacity: 1, y: "0rem" }}
      transition={{ duration: 0.75, ease: EASE_OUT, delay: introDelay }}
      className={`group/fl fixed left-1/2 top-[var(--gutter)] z-[100] w-[calc(100%-2*var(--gutter))] max-w-[54rem] -translate-x-1/2 overflow-hidden rounded-[1.75rem] border border-border bg-[var(--surface-2)] text-[var(--text-1)] [--bar-height:2.5rem] [--menu-gap:7rem] [--panel-padding:0.5rem] [--surface-2:color-mix(in_srgb,var(--card)_94%,transparent)] [--surface-3:color-mix(in_srgb,var(--foreground)_8%,transparent)] [--text-1:var(--foreground)] [--text-2:var(--muted-foreground)] [--tone:220ms_linear_180ms] backdrop-blur-md data-[open=true]:border-transparent data-[open=true]:[--surface-3:rgb(255_255_255/0.16)] data-[open=true]:[--text-1:rgb(255_255_255)] data-[open=true]:[--text-2:rgb(255_255_255/0.72)] data-[open=true]:[--tone:180ms_linear] lg:top-[1.5rem] ${className}`}
    >
      <div className="p-[var(--panel-padding)]">
        <div className="relative z-[1] flex h-[var(--bar-height)] items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center">
            {brandName ? (
              <SmartLink
                href={homeHref}
                data-close
                className="ml-2 flex h-10 min-w-0 items-center rounded-full no-underline [transition:color_var(--tone)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current lg:ml-3"
              >
                <p className="m-0 truncate whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:var(--text-small)] font-medium leading-none tracking-[-0.03em] lg:text-[length:var(--text-body)]">
                  {brandName}
                </p>
              </SmartLink>
            ) : (
              <SmartLink
                href={homeHref}
                data-close
                aria-label="Home"
                className="ml-1 grid size-10 place-items-center rounded-full [transition:color_var(--tone)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="block size-6">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M7 15.5 15.5 7M9.5 18.5 18.5 9.5" />
                </svg>
              </SmartLink>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-0.5 max-[879px]:mr-0.5">
            {sections.map((section, index) => (
              <button
                key={section.label}
                type="button"
                id={`flood-trigger-${index}`}
                aria-expanded="false"
                aria-controls={`flood-section-${index}`}
                data-trigger={index}
                className="group/tr h-10 cursor-pointer rounded-full px-2 font-[family-name:var(--font-body)] text-[length:var(--text-label)] leading-[1.2] [transition:background-color_var(--tone)] aria-expanded:bg-[var(--surface-3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current lg:px-3.5 lg:text-[length:var(--text-small)]"
              >
                <div className="relative block overflow-hidden">
                  <p className="m-0 block whitespace-nowrap text-[var(--text-2)] [transition:translate_480ms_cubic-bezier(0.4,0,0.22,1),top_480ms_cubic-bezier(0.4,0,0.22,1),color_var(--tone)] group-aria-expanded/tr:-translate-y-full [@media(hover:hover)]:group-hover/tr:-translate-y-full">
                    {section.label}
                  </p>
                  <p
                    aria-hidden="true"
                    className="m-0 absolute left-0 top-full block w-full whitespace-nowrap text-[var(--text-1)] [transition:translate_480ms_cubic-bezier(0.4,0,0.22,1),top_480ms_cubic-bezier(0.4,0,0.22,1),color_var(--tone)] group-aria-expanded/tr:top-0 [@media(hover:hover)]:group-hover/tr:top-0"
                  >
                    {section.label}
                  </p>
                </div>
              </button>
            ))}
          </div>
          <div className="hidden flex-1 justify-end lg:flex">
            {cta && (
              <SmartLink
                href={cta.href}
                data-close
                className="group/cta inline-flex h-10 items-center rounded-full bg-primary px-[1.125rem] font-[family-name:var(--font-body)] text-[length:var(--text-small)] leading-[1.2] text-primary-foreground [transition:background-color_var(--tone),color_var(--tone)] group-data-[open=true]/fl:bg-[var(--surface-3)] group-data-[open=true]/fl:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              >
                <div className="relative block overflow-hidden">
                  <p className="m-0 block whitespace-nowrap [transition:translate_480ms_cubic-bezier(0.4,0,0.22,1),top_480ms_cubic-bezier(0.4,0,0.22,1),color_var(--tone)] [@media(hover:hover)]:group-hover/cta:-translate-y-full">
                    {cta.label}
                  </p>
                  <p
                    aria-hidden="true"
                    className="m-0 absolute left-0 top-full block w-full whitespace-nowrap [transition:translate_480ms_cubic-bezier(0.4,0,0.22,1),top_480ms_cubic-bezier(0.4,0,0.22,1),color_var(--tone)] [@media(hover:hover)]:group-hover/cta:top-0"
                  >
                    {cta.label}
                  </p>
                </div>
              </SmartLink>
            )}
          </div>
        </div>
        <div
          data-body
          className="isolate h-0 opacity-0 transition-opacity delay-[180ms] duration-[240ms] ease-linear group-data-[open=true]/fl:opacity-100 group-data-[open=true]/fl:transition-none"
        >
          {sections.map((section, index) => (
            <div
              key={section.label}
              id={`flood-section-${index}`}
              role="region"
              aria-labelledby={`flood-trigger-${index}`}
              data-sheet
              inert
              className="invisible absolute left-0 top-0 flex h-[var(--sheet-height,388px)] w-full flex-col overflow-hidden pb-6 pl-3 pr-5 pt-[calc(var(--panel-padding)+var(--bar-height)+var(--menu-gap))] text-white lg:pl-5"
            >
              <img
                data-cover
                src={section.imageSrc}
                alt=""
                style={{ objectPosition: section.imagePosition }}
                className="absolute inset-0 size-full object-cover will-change-transform"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(ellipse_80%_85%_at_0%_100%,rgba(0,0,0,0.84)_0%,rgba(0,0,0,0.72)_38%,rgba(0,0,0,0.42)_68%,rgba(0,0,0,0)_100%),linear-gradient(to_bottom,rgba(0,0,0,0.6)_0,rgba(0,0,0,0.4)_56px,rgba(0,0,0,0)_148px),linear-gradient(to_top,rgba(0,0,0,0.58),rgba(0,0,0,0)_70%)]"
              />
              <div data-links className="relative flex flex-none flex-col [@media(hover:hover)]:[&:has(a:hover)_a:not(:hover)_p]:opacity-40">
                {section.links.map((link, linkIndex) => {
                  const isActive = link.href === pathname;
                  return (
                    <SmartLink
                      key={link.label}
                      href={link.href}
                      data-close
                      aria-current={isActive ? "page" : undefined}
                      style={{ "--i": linkIndex + 1 } as React.CSSProperties}
                      className={`group/lk relative block overflow-hidden rounded-[var(--radius-card)] px-3 font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] leading-[1.2] tracking-[var(--heading-tracking)] opacity-0 transition-opacity duration-[280ms] ease-out before:absolute before:left-3 before:top-1/2 before:h-0.5 before:w-[0.45em] before:origin-left before:-translate-y-1/2 before:bg-current before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.19,1,0.22,1)] before:content-[''] focus-visible:-outline-offset-2 focus-visible:outline-white focus-visible:before:scale-x-100 group-data-[open=true]/fl:opacity-100 group-data-[open=true]/fl:[transition-delay:calc((var(--i)-1)*36ms)] [@media(hover:hover)]:hover:before:scale-x-100 ${isActive ? "before:scale-x-100" : "before:scale-x-0"}`}
                    >
                      <p className={`m-0 block py-1 transition-[transform,opacity] duration-[500ms,200ms] ease-[cubic-bezier(0.19,1,0.22,1),ease] group-focus-visible/lk:translate-x-[0.7em] [@media(hover:hover)]:group-hover/lk:translate-x-[0.7em] ${isActive ? "translate-x-[0.7em]" : ""}`}>
                        {link.label}
                      </p>
                    </SmartLink>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default FloodRevealNav;
