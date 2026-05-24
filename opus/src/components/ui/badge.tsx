"use client";

import * as React from "react";
import { clsx } from "clsx";

/* ── Badge Component ── */
interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "default"
    | "primary"
    | "accent"
    | "success"
    | "warning"
    | "error"
    | "outline"
    | "processing";
  size?: "sm" | "md" | "lg";
  /** Pulsing dot indicator */
  dot?: boolean;
}

const variantStyles = {
  default: "bg-surface-hover text-text-secondary border border-border",
  primary: "bg-primary-muted text-primary-light border border-primary/20",
  accent: "bg-accent-muted text-accent-light border border-accent/20",
  success: "bg-success-muted text-success-light border border-success/20",
  warning: "bg-warning-muted text-warning-light border border-warning/20",
  error: "bg-error-muted text-error-light border border-error/20",
  outline: "bg-transparent text-text-secondary border border-border",
  processing:
    "bg-primary-muted text-primary-light border border-primary/20 animate-pulse",
};

const sizeStyles = {
  sm: "text-[10px] px-1.5 py-0.5 rounded-md",
  md: "text-xs px-2 py-0.5 rounded-lg",
  lg: "text-sm px-2.5 py-1 rounded-lg",
};

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    { className, variant = "default", size = "md", dot, children, ...props },
    ref
  ) => {
    return (
      <span
        ref={ref}
        className={clsx(
          "inline-flex items-center gap-1 font-medium whitespace-nowrap",
          variantStyles[variant],
          sizeStyles[size],
          className
        )}
        {...props}
      >
        {dot && (
          <span
            className={clsx(
              "w-1.5 h-1.5 rounded-full",
              variant === "success" && "bg-success",
              variant === "warning" && "bg-warning",
              variant === "error" && "bg-error",
              variant === "primary" && "bg-primary-light",
              variant === "accent" && "bg-accent-light",
              variant === "processing" && "bg-primary-light animate-pulse",
              (variant === "default" || variant === "outline") &&
                "bg-text-muted"
            )}
          />
        )}
        {children}
      </span>
    );
  }
);
Badge.displayName = "Badge";

export { Badge };
