import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Wordmark from "@/components/ui/Wordmark";
import { COMPANY, NAV_ITEMS } from "@/data/siteData";

function isRouteActive(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export default function SiteNavbar() {
  const { pathname } = useLocation();
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        data-webild-section="Header"
        className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
          scrolled || menuOpen
            ? "border-b border-[#E5E5E5] bg-[#FFFFFF]/95 backdrop-blur-md"
            : "border-b border-transparent bg-[#FFFFFF]"
        }`}
      >
        <nav aria-label="Main navigation" className="mx-auto flex h-[72px] w-[var(--container)] items-center justify-between gap-3 sm:gap-6">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            aria-label="CEFABEX INNOVATIONS Home"
            className="min-w-0 shrink-0 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#000000]"
          >
            <Wordmark tone="dark" />
          </Link>

          <ul className="hidden items-center gap-7 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = isRouteActive(pathname, item.to);
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={`relative inline-flex py-2 text-[length:var(--text-small)] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#000000] ${
                      active ? "text-[#000000]" : "text-[#777777] hover:text-[#111111]"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 }}
                        className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#000000]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/contact"
              className="hidden h-10 items-center justify-center rounded-[var(--radius-button)] bg-[#000000] px-5 text-[length:var(--text-small)] font-medium text-[#FFFFFF] transition-colors duration-300 hover:bg-[#222222] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000] lg:inline-flex"
            >
              Start Your Project
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center rounded-[var(--radius-button)] border border-[#E5E5E5] bg-[#FFFFFF] text-[#111111] transition-colors duration-200 hover:border-[#111111] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000] lg:hidden"
            >
              {menuOpen ? <X className="size-5" strokeWidth={1.75} aria-hidden="true" /> : <Menu className="size-5" strokeWidth={1.75} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-[#000000]/40 lg:hidden"
            aria-hidden="true"
          />
        )}
        {menuOpen && (
          <motion.div
            key="mobile-drawer"
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: "100%" }}
            transition={{ duration: reduce ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-[26rem] flex-col justify-between border-l border-[#E5E5E5] bg-[#FFFFFF] p-6 lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-5">
                <Link to="/" onClick={() => setMenuOpen(false)} aria-label="CEFABEX INNOVATIONS Home">
                  <Wordmark tone="dark" />
                </Link>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex size-10 items-center justify-center rounded-[var(--radius-button)] border border-[#E5E5E5] text-[#111111] transition-colors hover:border-[#000000]"
                >
                  <X className="size-5" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <ul className="mt-6 flex flex-col">
                {NAV_ITEMS.map((item) => {
                  const active = isRouteActive(pathname, item.to);
                  return (
                    <li key={item.to} className="border-b border-[#E5E5E5]">
                      <Link
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center justify-between py-4 text-[1.25rem] font-[family-name:var(--font-heading)] font-medium tracking-[-0.02em] transition-colors ${
                          active ? "text-[#000000]" : "text-[#777777] hover:text-[#111111]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && <span className="h-1.5 w-1.5 rounded-full bg-[#000000]" aria-hidden="true" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8">
                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary h-12 w-full rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="border-t border-[#E5E5E5] pt-5 text-[length:var(--text-small)] text-[#777777]">
              <p className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] text-[#111111]">
                {COMPANY.tagline}
              </p>
              <div className="mt-3 flex flex-col gap-1.5">
                <a href={COMPANY.phoneHref} className="transition-colors hover:text-[#000000]">
                  {COMPANY.phone}
                </a>
                <a href={COMPANY.emailHref} className="break-all transition-colors hover:text-[#000000]">
                  {COMPANY.email}
                </a>
                <p>{COMPANY.location}</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#111111] transition-colors hover:text-[#000000]"
                  >
                    <span>WhatsApp</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                  <a
                    href={COMPANY.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#111111] transition-colors hover:text-[#000000]"
                  >
                    <span>{COMPANY.instagramHandle}</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                  <a
                    href={COMPANY.youtubeHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#111111] transition-colors hover:text-[#000000]"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
