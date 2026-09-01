"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buildQueryHref } from "@/lib/listing";

interface PaginationProps {
  page: number;
  totalPages: number;
  basePath?: string;
  query?: Record<string, string | number | undefined | null>;
  onPageChange?: (page: number) => void;
}

function visiblePages(current: number, total: number): (number | "...")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const candidates = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...candidates].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const result: (number | "...")[] = [];

  for (const p of sorted) {
    const prev = result[result.length - 1];
    if (typeof prev === "number" && p - prev > 1) {
      result.push("...");
    }
    result.push(p);
  }

  return result;
}

const btnClass =
  "inline-flex items-center justify-center min-w-10 h-10 px-3 rounded-xl text-sm font-medium border transition-colors";

export default function Pagination({
  page,
  totalPages,
  basePath,
  query,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = visiblePages(page, totalPages);
  const useLinks = Boolean(basePath);

  const renderButton = (
    target: number,
    content: ReactNode,
    opts: { disabled?: boolean; current?: boolean; label: string }
  ) => {
    const className = `${btnClass} ${
      opts.current
        ? "bg-mustard text-warm-black border-mustard"
        : opts.disabled
          ? "border-warm-black/10 text-warm-black/30 cursor-not-allowed"
          : "border-warm-black/10 text-warm-black hover:border-mustard hover:text-mustard bg-white"
    }`;

    if (useLinks && basePath && !opts.disabled) {
      return (
        <Link
          href={buildQueryHref(basePath, { ...query, page: target })}
          className={className}
          aria-label={opts.label}
          aria-current={opts.current ? "page" : undefined}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        type="button"
        onClick={() => !opts.disabled && onPageChange?.(target)}
        disabled={opts.disabled}
        className={className}
        aria-label={opts.label}
        aria-current={opts.current ? "page" : undefined}
      >
        {content}
      </button>
    );
  };

  return (
    <nav className="flex items-center justify-center gap-2 mt-10" aria-label="Paginación">
      {renderButton(page - 1, <ChevronLeft className="w-4 h-4" />, {
        disabled: page <= 1,
        label: "Página anterior",
      })}

      {pages.map((item, index) =>
        item === "..." ? (
          <span key={`ellipsis-${index}`} className="px-1 text-warm-black/40">
            …
          </span>
        ) : (
          <span key={item}>
            {renderButton(item, item, {
              current: item === page,
              label: `Página ${item}`,
            })}
          </span>
        )
      )}

      {renderButton(page + 1, <ChevronRight className="w-4 h-4" />, {
        disabled: page >= totalPages,
        label: "Página siguiente",
      })}
    </nav>
  );
}
