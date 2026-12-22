import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[120px] w-full rounded-xl border border-[#17243B]/15 bg-white px-4 py-3 text-sm text-[#17243B] placeholder:text-[#17243B]/45 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1746E8] focus-visible:border-[#1746E8] disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";
