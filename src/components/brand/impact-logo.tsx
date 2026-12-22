import Link from "next/link";
import { cn } from "@/lib/utils";

interface ImpactLogoProps {
  variant?: "dark" | "light";
  className?: string;
  href?: string;
}

export function ImpactLogo({
  variant = "dark",
  className,
  href = "/",
}: ImpactLogoProps) {
  const content = (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-heading text-xl font-bold tracking-tight select-none",
        variant === "dark" ? "text-[#07152F]" : "text-white",
        className
      )}
    >
      {/* Official imPACT "iP" geometric monogram */}
      <span
        className={cn(
          "relative flex h-9 w-9 items-center justify-center rounded-xl shadow-sm transition-transform duration-200 hover:scale-105",
          variant === "dark"
            ? "bg-[#1746E8] text-white"
            : "bg-[#1746E8] text-white ring-1 ring-white/20"
        )}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 100 100"
          fill="none"
          aria-hidden="true"
        >
          {/* Dot of 'i' */}
          <circle cx="28" cy="25" r="9.5" fill="currentColor" />
          {/* Stem of 'i' */}
          <rect x="19" y="41" width="18" height="40" rx="2" fill="currentColor" />
          {/* Geometric 'P' */}
          <path
            d="M44 17H64C78.3594 17 88 26.6406 88 40C88 53.3594 78.3594 63 64 63H61V72C61 81.9411 52.9411 90 43 90H42V48H63C67.9706 48 71.5 44.4706 71.5 40C71.5 35.5294 67.9706 32 63 32H44V17Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span>
        im<span className={variant === "dark" ? "text-[#1746E8]" : "text-[#58D8FF]"}>PACT</span>
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link href={href} className="inline-flex items-center">
      {content}
    </Link>
  );
}
