import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type WordmarkProps = {
  tone?: "dark" | "light";
  compact?: boolean;
  className?: string;
};

export default function Wordmark({ tone = "dark", compact = false, className }: WordmarkProps) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline gap-1.5 select-none whitespace-nowrap font-[family-name:var(--font-heading)] uppercase tracking-[0.14em]",
        tone === "dark" ? "text-[#000000]" : "text-[#FFFFFF]",
        className,
      )}
    >
      <span className="text-[0.95rem] font-semibold leading-none sm:text-[1.02rem]">CEFABEX</span>
      {!compact && (
        <span
          className={cn(
            "text-[0.72rem] font-normal tracking-[0.18em] leading-none sm:text-[0.75rem]",
            tone === "dark" ? "text-[#777777]" : "text-[#E5E5E5]/70",
          )}
        >
          INNOVATIONS
        </span>
      )}
    </span>
  );
}
