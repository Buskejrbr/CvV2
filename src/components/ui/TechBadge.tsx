import { cn } from "@/lib/utils";

export function TechBadge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-blue-300/10 bg-blue-400/[0.06]",
        "px-3 py-1.5 font-mono text-[11px] font-medium tracking-wide text-blue-100/80",
        className,
      )}
    >
      {children}
    </span>
  );
}
