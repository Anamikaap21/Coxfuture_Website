"use client";

import React from "react";
import Link from "next/link";
import { motion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/effects/MagneticButton";

interface BaseButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseButtonProps &
  Omit<HTMLMotionProps<"button">, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const sizeClasses: Record<"sm" | "md" | "lg", string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm md:text-base",
  lg: "px-7 py-3.5 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  magnetic = variant === "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "group relative inline-flex items-center justify-center gap-2 rounded-[10px] font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0F] disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

  const variantStyles = {
    primary:
      "bg-brand-gradient text-white shadow-[0_8px_28px_rgba(124,58,237,0.35)] hover:shadow-[0_12px_36px_rgba(124,58,237,0.55)]",
    secondary:
      "border-brand-gradient bg-[#12121A]/80 text-[#F5F5F7] hover:bg-brand-gradient hover:text-white hover:shadow-[0_10px_30px_rgba(59,130,246,0.3)]",
    ghost:
      "px-1 py-1 text-[#F5F5F7] hover:text-white",
  }[variant];

  const classes = cn(
    baseStyles,
    variant !== "ghost" && sizeClasses[size],
    variantStyles,
    className
  );

  const innerContent = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
      {variant === "ghost" && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[2px] w-0 bg-brand-gradient transition-all duration-300 group-hover:w-full"
        />
      )}
    </>
  );

  const element =
    "href" in props && props.href !== undefined ? (
      <Link
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        className={classes}
      >
        {innerContent}
      </Link>
    ) : (
      <motion.button
        whileTap={{ scale: 0.97 }}
        className={classes}
        {...(props as Omit<HTMLMotionProps<"button">, "className" | "children">)}
      >
        {innerContent}
      </motion.button>
    );

  if (magnetic && variant === "primary") {
    return <MagneticButton>{element}</MagneticButton>;
  }

  return element;
}
