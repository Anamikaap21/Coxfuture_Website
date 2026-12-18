import React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  hoverGlow?: boolean;
}

export function Card({
  children,
  className,
  hoverGlow = true,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[16px] border border-white/[0.08] bg-[#12121A] p-6 transition-all duration-300",
        hoverGlow &&
          "hover:-translate-y-1 hover:border-[#7C3AED]/45 hover:shadow-[0_16px_40px_rgba(124,58,237,0.18)]",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
