import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  href?: string;
}

const sizeMap = {
  sm: { text: "text-lg", badge: "text-[9px] px-1" },
  md: { text: "text-2xl", badge: "text-[10px] px-1.5" },
  lg: { text: "text-3xl", badge: "text-xs px-2" },
};

export function Logo({ className, size = "md", href = "/" }: LogoProps) {
  const s = sizeMap[size];

  const content = (
    <span className={cn("inline-flex items-center gap-1.5 font-bold", s.text, className)}>
      {/* Gradient clip icon */}
      <span className="relative flex items-center justify-center w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary-light shadow-glow-sm">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <path
            d="M5 3L19 12L5 21V3Z"
            fill="white"
            className="drop-shadow"
          />
          <rect x="16" y="3" width="3" height="18" rx="1.5" fill="rgba(255,255,255,0.6)" />
        </svg>
      </span>
      <span>
        <span className="text-gradient-primary">ClipForge</span>
        <span
          className={cn(
            "ml-1 bg-gradient-to-r from-accent to-accent-light text-background font-bold rounded-md py-0.5",
            s.badge
          )}
        >
          AI
        </span>
      </span>
    </span>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex items-center" aria-label="ClipForge AI Home">
        {content}
      </Link>
    );
  }

  return content;
}
