import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-xl border border-[#17243B]/15 bg-white px-4 py-2 text-sm text-[#17243B] placeholder:text-[#17243B]/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1746E8] focus-visible:border-[#1746E8] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";
