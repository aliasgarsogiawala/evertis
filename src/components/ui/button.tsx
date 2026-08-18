import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

const Arrow = () => (
  <svg viewBox="0 0 14 14" fill="none" className="h-3 w-3 shrink-0">
    <path
      d="M1.5 7h10m0 0L7.8 3.3M11.5 7l-3.7 3.7"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Solid ink button. Used once or twice per page, never more. */
export function Button({
  children,
  className,
  tone = "ink",
  ...props
}: ComponentProps<"a"> & { children: ReactNode; tone?: "ink" | "paper" }) {
  return (
    <a
      {...props}
      className={cn(
        "group inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[13px] font-medium transition-colors duration-300",
        tone === "ink"
          ? "bg-ink text-paper hover:bg-accent"
          : "bg-paper text-ink hover:bg-paper-3",
        className,
      )}
    >
      {children}
      <span className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
        <Arrow />
      </span>
    </a>
  );
}

/** Text link with a rule that wipes underneath on hover. */
export function TextLink({
  children,
  className,
  ...props
}: ComponentProps<"a"> & { children: ReactNode }) {
  return (
    <a
      {...props}
      className={cn(
        "link-wipe inline-flex items-center gap-2 text-[13px] font-medium",
        className,
      )}
    >
      {children}
      <Arrow />
    </a>
  );
}
