import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  function Input({ className, ...props }, ref) {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full rounded-xl border-0 bg-card text-sm text-foreground outline-none ring-0 placeholder:text-muted-foreground focus-visible:shadow-[var(--shadow-panel)]",
          className,
        )}
        {...props}
      />
    );
  },
);
