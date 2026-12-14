import { SectionLink } from "./section-link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <SectionLink
      href="/"
      className={`brand inline-flex items-center gap-[10px] whitespace-nowrap text-[15px] font-bold tracking-[-0.035em] no-underline ${light ? "text-white" : "text-ink"} max-[480px]:gap-[7px] max-[480px]:text-[13px]`}
      aria-label="Command Center home"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 36 36"
        className="brand-mark h-9 w-9 shrink-0 max-[480px]:h-8 max-[480px]:w-8"
        fill="none"
      >
        <rect x="1" y="1" width="34" height="34" rx="11" stroke="currentColor" />
        <path
          d="M25.5 12.5a10 10 0 1 0 0 11M24 18h-8"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="24.5" cy="18" r="2" fill="#3FBF5A" />
      </svg>
      <span>Command Center</span>
    </SectionLink>
  );
}
