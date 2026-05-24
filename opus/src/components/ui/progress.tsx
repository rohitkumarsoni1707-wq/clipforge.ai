"use client";

import * as React from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";
import { clsx } from "clsx";

/* ── Progress Bar Component ── */
interface ProgressProps
  extends React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root> {
  /** Progress value 0-100 */
  value?: number;
  /** Visual variant */
  variant?: "default" | "gradient" | "success" | "warning" | "error" | "accent";
  /** Size */
  size?: "sm" | "md" | "lg";
  /** Show percentage text */
  showValue?: boolean;
  /** Label text */
  label?: string;
  /** Animated shimmer effect */
  animated?: boolean;
}

const barColors = {
  default: "bg-primary",
  gradient: "bg-gradient-to-r from-primary via-primary-light to-accent",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  accent: "bg-gradient-to-r from-accent to-accent-light",
};

const sizeClasses = {
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

const Progress = React.forwardRef<
  React.ComponentRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>(
  (
    {
      className,
      value = 0,
      variant = "default",
      size = "md",
      showValue = false,
      label,
      animated = false,
      ...props
    },
    ref
  ) => {
    const clampedValue = Math.min(100, Math.max(0, value));

    return (
      <div className="w-full space-y-1.5">
        {(label || showValue) && (
          <div className="flex items-center justify-between">
            {label && (
              <span className="text-xs font-medium text-text-secondary">
                {label}
              </span>
            )}
            {showValue && (
              <span className="text-xs font-mono text-text-muted">
                {Math.round(clampedValue)}%
              </span>
            )}
          </div>
        )}
        <ProgressPrimitive.Root
          ref={ref}
          className={clsx(
            "relative overflow-hidden rounded-full bg-surface-hover",
            sizeClasses[size],
            className
          )}
          value={clampedValue}
          {...props}
        >
          <ProgressPrimitive.Indicator
            className={clsx(
              "h-full rounded-full transition-all duration-500 ease-out",
              barColors[variant],
              animated && "shimmer"
            )}
            style={{ width: `${clampedValue}%` }}
          />
        </ProgressPrimitive.Root>
      </div>
    );
  }
);
Progress.displayName = "Progress";

export { Progress };
