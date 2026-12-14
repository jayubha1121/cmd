"use client";

import type { MouseEventHandler, ReactNode } from "react";

type SectionLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function SectionLink({
  href,
  children,
  className,
  "aria-label": ariaLabel,
  onClick,
}: SectionLinkProps) {
  function handleClick(event: React.MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const destination = new URL(href, window.location.href);
    if (destination.origin !== window.location.origin) return;

    const pathSegments = destination.pathname.split("/").filter(Boolean);
    const sectionId = pathSegments[pathSegments.length - 1] || "top";
    const target = document.getElementById(sectionId);
    if (!target) return;

    event.preventDefault();
    const nextUrl = `${destination.pathname}${destination.search}`;
    if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
      window.history.pushState(null, "", nextUrl);
    }
    target.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      onClick={handleClick}
    >
      {children}
    </a>
  );
}
