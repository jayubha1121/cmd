"use client";

import { useState } from "react";
import { Logo } from "./logo";
import { SectionLink } from "./section-link";

const links = [
  ["Modules", "/modules"],
  ["Workflow", "/workflow"],
  ["Two views", "/views"],
  ["Security", "/security"],
  ["FAQ", "/faq"],
];

export function Header() {
  const [open, setOpen] = useState(false);

  function closeMenu() {
    setOpen(false);
  }

  return (
    <header className="site-header sticky top-0 z-20 w-full border-b border-line/80 bg-white/[0.94] backdrop-blur-[14px]">
      <div className="header-inner mx-auto flex min-h-20 w-[calc(100%-64px)] max-w-[1280px] items-center justify-between gap-[30px] max-[1020px]:w-[calc(100%-48px)] max-[760px]:min-h-[69px] max-[760px]:w-[calc(100%-40px)] max-[760px]:max-w-[600px] max-[480px]:w-[calc(100%-36px)]">
        <Logo />
        <nav className="desktop-nav flex items-center gap-[clamp(18px,2.4vw,36px)] max-[1020px]:gap-[17px] max-[1020px]:text-xs max-[760px]:hidden" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <SectionLink key={href} href={href} className="text-[13px] font-medium text-ink-2 no-underline transition-colors duration-150 hover:text-accent-ink max-[1020px]:text-xs">
              {label}
            </SectionLink>
          ))}
        </nav>
        <div className="header-actions flex items-center gap-3 max-[480px]:gap-2">
          <SectionLink className="button button-primary header-demo inline-flex min-h-12 items-center justify-center gap-4 rounded-full border border-transparent bg-ink px-[23px] text-[13px] font-semibold text-white no-underline transition duration-150 hover:-translate-y-px hover:bg-[#17452b] max-[760px]:min-h-10 max-[760px]:px-[17px] max-[760px]:text-[11px] max-[480px]:min-h-[38px] max-[480px]:px-[13px] max-[480px]:text-[10px]" href="/contact">
            Book demo
          </SectionLink>
          <button
            type="button"
            className="menu-toggle hidden h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-line bg-white max-[760px]:flex"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="h-px w-[14px] bg-ink" />
            <span className="h-px w-[14px] bg-ink" />
          </button>
        </div>
      </div>
      <nav
        id="mobile-navigation"
        className={`mobile-nav hidden grid-cols-2 gap-0 border-t border-line px-5 pb-[15px] pt-1${open ? " max-[760px]:grid" : ""}`}
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {links.map(([label, href]) => (
          <SectionLink key={href} href={href} onClick={closeMenu} className="py-[11px] text-[13px] font-medium text-ink-2 no-underline transition-colors hover:text-accent-ink">
            {label}
          </SectionLink>
        ))}
      </nav>
    </header>
  );
}
