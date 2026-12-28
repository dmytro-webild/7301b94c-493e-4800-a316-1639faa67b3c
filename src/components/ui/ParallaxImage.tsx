import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  offset?: number;
  priority?: boolean;
};

export default function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  priority = false,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div
      ref={ref}
      className={cn("relative overflow-hidden bg-[#F5F5F5]", className)}
    >
      <motion.div
        style={reduce ? undefined : { y }}
        className="h-[116%] w-full -mt-[8%] will-change-transform"
      >
        <Media
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={cn(
            "h-full w-full object-cover grayscale contrast-[1.06] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            imgClassName,
          )}
        />
      </motion.div>
    </div>
  );
}
