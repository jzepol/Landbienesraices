import Link from "next/link";
import { BRAND_NAME, BRAND_SUBTITLE } from "@/lib/constants";

interface LogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export default function Logo({ variant = "dark", size = "md", className = "" }: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-warm-black";
  const subtitleColor = variant === "light" ? "text-white/70" : "text-warm-black/60";

  const nameSizes = {
    sm: "text-xl",
    md: "text-2xl md:text-3xl",
    lg: "text-4xl md:text-5xl",
  };

  const subtitleSizes = {
    sm: "text-[8px]",
    md: "text-[10px] md:text-xs",
    lg: "text-xs md:text-sm",
  };

  const iconSizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-14 h-14",
  };

  return (
    <Link href="/" className={`flex items-center gap-3 group ${className}`}>
      <svg
        viewBox="0 0 48 48"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <circle cx="24" cy="24" r="22" fill="#D4A017" opacity="0.15" />
        <path
          d="M14 28c2-8 8-14 16-16 2 6-1 12-6 16-3 2-7 2-10 0z"
          fill="#D4A017"
        />
        <path
          d="M30 12c4 2 8 6 10 12-3-1-6-1-8 0 1-4 0-8-2-12z"
          fill="#1A1A1A"
        />
        <circle cx="28" cy="16" r="1.5" fill="#1A1A1A" />
        <path
          d="M18 30c-1 2-1 4 0 6"
          stroke="#D4A017"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={`font-sans font-extrabold tracking-tight ${nameSizes[size]} ${textColor}`}
        >
          {BRAND_NAME.slice(0, 5)}
          <span className="text-mustard">{BRAND_NAME.slice(5)}</span>
        </span>
        <span
          className={`font-sans font-medium uppercase tracking-[0.25em] mt-1 ${subtitleSizes[size]} ${subtitleColor}`}
        >
          {BRAND_SUBTITLE}
        </span>
      </div>
    </Link>
  );
}