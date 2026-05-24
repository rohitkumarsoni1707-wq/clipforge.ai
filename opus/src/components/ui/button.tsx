"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { clsx } from "clsx";

/* ── Button Variants ── */
const buttonVariants = cva(
  // Base styles
  "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300 cursor-pointer select-none disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
  {
    variants: {
      variant: {
        primary:
          "bg-gradient-to-r from-primary to-primary-light text-white shadow-lg hover:shadow-glow hover:scale-[1.02] active:scale-[0.98]",
        secondary:
          "bg-surface border border-border text-text-primary hover:bg-surface-hover hover:border-primary-muted",
        ghost:
          "bg-transparent text-text-secondary hover:text-text-primary hover:bg-surface-hover",
        danger:
          "bg-error/10 border border-error/20 text-error hover:bg-error/20 hover:border-error/40",
        outline:
          "bg-transparent border border-border text-text-primary hover:bg-surface hover:border-primary-muted",
        accent:
          "bg-gradient-to-r from-accent to-accent-light text-white shadow-lg hover:shadow-glow-accent hover:scale-[1.02] active:scale-[0.98]",
        link: "bg-transparent text-primary hover:text-primary-light underline-offset-4 hover:underline p-0 h-auto",
      },
      size: {
        sm: "h-8 px-3 text-xs rounded-lg",
        md: "h-10 px-4 text-sm",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-8 text-lg rounded-2xl",
        icon: "h-10 w-10 p-0",
        "icon-sm": "h-8 w-8 p-0 rounded-lg",
        "icon-lg": "h-12 w-12 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

/* ── Button Props ── */
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Show loading spinner */
  isLoading?: boolean;
  /** Icon to show before text */
  leftIcon?: React.ReactNode;
  /** Icon to show after text */
  rightIcon?: React.ReactNode;
}

/* ── Button Component ── */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      isLoading,
      leftIcon,
      rightIcon,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        className={clsx(buttonVariants({ variant, size }), className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading ? (
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        ) : (
          leftIcon
        )}
        {children}
        {rightIcon}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
