import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1746E8] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
  {
    variants: {
      variant: {
        primary:
          "bg-[#1746E8] text-white hover:bg-[#1238BD] shadow-sm hover:shadow-md",
        secondary:
          "bg-[#07152F] text-white hover:bg-[#0D2147]",
        outline:
          "border border-[#17243B]/20 bg-white text-[#17243B] hover:border-[#1746E8] hover:text-[#1746E8]",
        outlineLight:
          "border border-white/30 bg-transparent text-white hover:bg-white/10",
        cyan:
          "bg-[#58D8FF] text-[#07152F] hover:bg-[#3ECDF8]",
        ghost:
          "text-[#17243B] hover:bg-[#EEF4FF] hover:text-[#1746E8]",
        destructive:
          "bg-red-600 text-white hover:bg-red-700",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-12 px-7 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
