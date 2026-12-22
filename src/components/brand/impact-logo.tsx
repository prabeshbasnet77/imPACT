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
      <span className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-[#1746E8] text-white shadow-sm">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M6 18L18 6M18 6H9M18 6V15"
            stroke="#58D8FF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>
        im<span className="text-[#1746E8]">PACT</span>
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
