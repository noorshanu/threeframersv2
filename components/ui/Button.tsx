"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { trackBookIntroCall } from "@/lib/analytics";
import { getBookingUrl } from "@/lib/booking";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  /** Cal intro call: UTM params + analytics (href optional). */
  bookCallPlacement?: string;
};

export function Button({
  href,
  children,
  className = "",
  external = false,
  bookCallPlacement,
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center rounded-lg bg-accent px-6 py-3 text-base font-medium text-accent-foreground no-underline transition-all duration-300",
    "hover:bg-accent/90 hover:px-8",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const resolvedHref =
    bookCallPlacement !== undefined
      ? getBookingUrl({ placement: bookCallPlacement })
      : (href ?? "#");

  const onBookClick = () => {
    if (bookCallPlacement) {
      trackBookIntroCall(bookCallPlacement);
    }
  };

  if (external || bookCallPlacement !== undefined) {
    return (
      <a
        href={resolvedHref}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onBookClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href ?? "/"} className={classes}>
      {children}
    </Link>
  );
}