import { ReactNode } from "react";
import { BadgeVariant } from "@/types";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
}

const styles: Record<BadgeVariant, string> = {
  live: "bg-accent-red text-white",
  upcoming: "bg-accent-blue/20 text-accent-blue border border-accent-blue/40",
  closed: "bg-white/10 text-gray-300 border border-white/10",
  default: "bg-white/10 text-white",
};

const Badge = ({ children, variant = "default" }: BadgeProps) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-heading font-semibold uppercase tracking-wider ${styles[variant]}`}
    >
      {variant === "live" && (
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
      )}
      {children}
    </span>
  );
};

export default Badge;
