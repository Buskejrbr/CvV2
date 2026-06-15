import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function GlassCard({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "glass-card relative isolate overflow-hidden rounded-3xl border border-white/10",
        "transition-[transform,border-color,box-shadow] duration-300",
        "hover:-translate-y-1 hover:border-blue-400/25 hover:shadow-[0_24px_70px_rgba(30,64,175,0.12)]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
