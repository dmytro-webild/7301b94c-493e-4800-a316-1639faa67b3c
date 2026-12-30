import { useEffect, useRef, useState } from "react";
import { useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const EASE_OUT = [0.19, 1, 0.22, 1] as const;
const EASE_WIPE = [0.65, 0, 0.35, 1] as const;
const COLUMNS = [0, 1, 2, 3];

const PAGE_TITLES: Record<string, string> = {
  "/": "Cefabex Innovations | Global Technology & Software Solutions",
  "/about": "About Us | Cefabex Innovations",
  "/services": "Our Services | Cefabex Innovations",
  "/solutions": "Solutions | Cefabex Innovations",
  "/projects": "Projects | Cefabex Innovations",
  "/contact": "Contact Us | Cefabex Innovations",
};

const PageTransition = ({ outletContext }: { outletContext?: unknown }) => {
  const location = useLocation();
  const outlet = useOutlet(outletContext);
  const lenis = useLenis();
  const reduce = Boolean(useReducedMotion());
  const prevPathRef = useRef(location.pathname);
  const [curtainKey, setCurtainKey] = useState(0);
  const [showCurtain, setShowCurtain] = useState(false);

  useEffect(() => {
    const title = PAGE_TITLES[location.pathname];
    if (title) document.title = title;
  }, [location.pathname]);

  useEffect(() => {
    if (prevPathRef.current === location.pathname) return;
    prevPathRef.current = location.pathname;
    if (reduce) {
      lenis?.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }
    setCurtainKey((k) => k + 1);
    setShowCurtain(true);
    const hideTimer = window.setTimeout(() => setShowCurtain(false), 900);
    return () => window.clearTimeout(hideTimer);
  }, [location.pathname, lenis, reduce]);

  const handleExitComplete = () => {
    lenis?.scrollTo(0, { immediate: true });
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  };

  return (
    <>
      <AnimatePresence mode="wait" initial={false} onExitComplete={handleExitComplete}>
        <motion.div
          key={location.pathname}
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{
            opacity: 1,
            y: 0,
            transition: reduce ? { duration: 0 } : { duration: 0.48, ease: EASE_OUT, delay: 0.08 },
          }}
          exit={
            reduce
              ? undefined
              : {
                  opacity: 0,
                  y: -10,
                  transition: { duration: 0.24, ease: EASE_WIPE },
                }
          }
          onAnimationComplete={(def) => {
            if (def && typeof def === "object" && "opacity" in def && def.opacity === 1) {
              requestAnimationFrame(() => ScrollTrigger.refresh());
            }
          }}
        >
          {outlet}
        </motion.div>
      </AnimatePresence>

      {showCurtain && !reduce && (
        <div
          key={curtainKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[99990] overflow-hidden"
        >
          <div className="grid size-full grid-cols-4">
            {COLUMNS.map((column) => (
              <motion.div
                key={column}
                initial={{ scaleY: 0, transformOrigin: "bottom" }}
                animate={{
                  scaleY: [0, 1, 1, 0],
                  transformOrigin: ["bottom", "bottom", "top", "top"],
                }}
                transition={{
                  duration: 0.72,
                  times: [0, 0.3, 0.48, 1],
                  ease: EASE_WIPE,
                  delay: column * 0.035,
                }}
                className="relative h-full bg-deep"
              >
                {column > 0 && (
                  <div className="absolute inset-y-0 left-0 w-px bg-white/15" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default PageTransition;
