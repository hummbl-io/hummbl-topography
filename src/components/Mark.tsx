import { cn } from "@/lib/utils";

export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("size-7", className)} aria-hidden="true">
      <circle cx="16" cy="6" r="2.1" fill="currentColor" />
      <circle cx="26" cy="12" r="2.1" fill="currentColor" />
      <circle cx="23" cy="24" r="2.1" fill="currentColor" />
      <circle cx="9" cy="24" r="2.1" fill="currentColor" />
      <circle cx="6" cy="12" r="2.1" fill="currentColor" />
      <circle cx="16" cy="16" r="2.4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M16 6 L26 12 L23 24 L9 24 L6 12 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
        opacity="0.7"
      />
    </svg>
  );
}
