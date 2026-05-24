"use client";

import * as React from "react";
import { clsx } from "clsx";

/* ── Card Variants ── */
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Glass effect intensity */
  variant?: "default" | "glass" | "glass-strong" | "elevated" | "interactive" | "accent";
  /** Animated gradient border */
  animatedBorder?: boolean;
  /** Padding size */
  padding?: "none" | "sm" | "md" | "lg" | "xl";
}

const paddingClasses = {
  none: "",
  sm: "p-3",
  md: "p-4 sm:p-5",
  lg: "p-5 sm:p-6 md:p-8",
  xl: "p-6 sm:p-8 md:p-10",
};

const variantClasses = {
  default:
    "bg-surface border border-border rounded-2xl",
  glass:
    "glass rounded-2xl",
  "glass-strong":
    "glass-strong rounded-2xl",
  elevated:
    "bg-surface border border-border rounded-2xl shadow-elevated",
  interactive:
    "glass rounded-2xl glass-hover cursor-pointer",
  accent:
    "glass-accent rounded-2xl",
};

/* ── Card Component ── */
const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = "default",
      animatedBorder = false,
      padding = "md",
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses = clsx(
      variantClasses[variant],
      paddingClasses[padding],
      animatedBorder && "border-animated",
      className
    );

    return (
      <div ref={ref} className={baseClasses} {...props}>
        {children}
      </div>
    );
  }
);
Card.displayName = "Card";

/* ── Card Header ── */
interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

const CardHeader = React.forwardRef<HTMLDivElement, CardHeaderProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx("flex flex-col gap-1.5 pb-4", className)}
      {...props}
    />
  )
);
CardHeader.displayName = "CardHeader";

/* ── Card Title ── */
interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

const CardTitle = React.forwardRef<HTMLHeadingElement, CardTitleProps>(
  ({ className, ...props }, ref) => (
    <h3
      ref={ref}
      className={clsx(
        "text-lg font-semibold text-text-primary leading-tight",
        className
      )}
      {...props}
    />
  )
);
CardTitle.displayName = "CardTitle";

/* ── Card Description ── */
interface CardDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={clsx("text-sm text-text-secondary", className)}
    {...props}
  />
));
CardDescription.displayName = "CardDescription";

/* ── Card Content ── */
interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}

const CardContent = React.forwardRef<HTMLDivElement, CardContentProps>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={clsx("", className)} {...props} />
  )
);
CardContent.displayName = "CardContent";

/* ── Card Footer ── */
interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

const CardFooter = React.forwardRef<HTMLDivElement, CardFooterProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={clsx("flex items-center pt-4 border-t border-border", className)}
      {...props}
    />
  )
);
CardFooter.displayName = "CardFooter";

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
};
