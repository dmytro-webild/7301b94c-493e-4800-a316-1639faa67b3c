import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { COMPANY } from "@/data/siteData";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type WordmarkProps = {
  tone?: "dark" | "light";
  compact?: boolean;
  showEmblem?: boolean;
  className?: string;
};

export default function Wordmark({
  tone = "dark",
  compact = false,
  showEmblem = true,
  className,
}: WordmarkProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 select-none whitespace-nowrap sm:gap-2.5",
        className,
      )}
    >
      {showEmblem && (
        <img
          src={COMPANY.emblemLogoSrc}
          alt="CEFABEX INNOVATIONS emblem"
          className="h-8 w-auto shrink-0 bg-transparent object-contain sm:h-9"
        />
      )}
      <span
        className={cn(
          "inline-flex items-baseline gap-1 font-[family-name:var(--font-heading)] uppercase sm:gap-1.5",
          tone === "dark" ? "text-[#000000]" : "text-[#FFFFFF]",
        )}
      >
        <span className="text-[0.82rem] font-semibold tracking-[0.1em] leading-none sm:text-[1.02rem] sm:tracking-[0.14em]">
          CEFABEX
        </span>
        {!compact && (
          <span
            className={cn(
              "text-[0.6rem] font-normal tracking-[0.1em] leading-none sm:text-[0.75rem] sm:tracking-[0.18em]",
              tone === "dark" ? "text-[#777777]" : "text-[#E5E5E5]/70",
            )}
          >
            INNOVATIONS
          </span>
        )}
      </span>
    </span>
  );
}
