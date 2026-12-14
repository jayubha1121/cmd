"use client";

import { KeyboardEvent, useRef, useState } from "react";

const views = [
  {
    label: "Super Admin",
    summary: "Oversee team operations, manage access and keep work moving with full visibility.",
    columns: [
      [
        "Create, assign, edit and delete tasks",
        "Review completed work and reopen it",
        "See team workload before assigning",
        "Create users, manage roles and offboard people",
      ],
      [
        "Approve or reject leave and employee documents",
        "Create offer letters and manage their template",
        "Track integrations and renewal reminders",
        "Set office hours, working days and timezone",
      ],
    ],
  },
  {
    label: "Team member",
    summary: "Stay focused on your work, track time and manage your own requests and documents.",
    columns: [
      [
        "See tasks sorted by priority and due date",
        "Start, pause and resume time on each task",
        "Comment and follow each task’s status",
      ],
      [
        "Apply for casual or emergency leave",
        "Keep profile, documents and vault up to date",
        "Read company policies and get notifications",
      ],
    ],
  },
];

export function ViewsTabs() {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const next = (active + direction + views.length) % views.length;
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="views-wrap mt-2 overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_24px_70px_rgba(11,42,26,0.07)]">
      <div className="flex flex-wrap items-center justify-between gap-5 border-b border-[#e5ece5] px-7 py-5 max-[480px]:items-start max-[480px]:px-4 max-[480px]:py-4">
        <div>
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-accent-ink">Workspace access</p>
          <p className="mb-0 text-xs text-ink-2">Select a role to preview its permissions.</p>
        </div>
        <div className="view-tabs flex w-fit gap-1 rounded-full bg-[#f0f5ef] p-1.5" role="tablist" aria-label="Choose a role">
          {views.map((view, index) => (
            <button
              key={view.label}
              ref={(element) => { refs.current[index] = element; }}
              id={`view-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={active === index}
              aria-controls={`view-panel-${index}`}
              tabIndex={active === index ? 0 : -1}
              className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-colors max-[480px]:gap-1.5 max-[480px]:px-3 max-[480px]:py-2 max-[480px]:text-[11px] ${active === index ? "bg-ink text-white shadow-[0_4px_12px_rgba(11,42,26,0.18)]" : "text-ink-2 hover:bg-white hover:text-ink"}`}
              onClick={() => setActive(index)}
              onKeyDown={onKeyDown}
            >
              <span className={`grid h-6 w-6 place-items-center rounded-full text-[9px] ${active === index ? "bg-white/15 text-[#c5f0cf]" : "bg-white text-accent-ink"}`} aria-hidden="true">0{index + 1}</span>
              {view.label}
            </button>
          ))}
        </div>
      </div>
      {views.map((view, index) => (
        <div
          key={view.label}
          id={`view-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`view-tab-${index}`}
          hidden={active !== index}
          className="view-panel animate-fade-in-fast p-7 max-[760px]:p-5 max-[480px]:p-4"
          tabIndex={0}
        >
          <div className="view-panel-heading relative mb-6 overflow-hidden rounded-[20px] bg-[linear-gradient(120deg,#0b2a1a,#18452b)] px-8 py-7 text-white max-[480px]:rounded-2xl max-[480px]:px-5 max-[480px]:py-6">
            <div className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border border-white/10" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-2 -top-16 h-48 w-48 rounded-full border border-dashed border-white/10" aria-hidden="true" />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#c5f0cf]">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                Role preview · 0{index + 1}
              </span>
              <h3 className="mb-0 mt-4 text-[clamp(27px,3vw,36px)] font-semibold tracking-[-0.04em]">{view.label}</h3>
              <p className="mb-0 mt-2 max-w-[620px] text-[13px] leading-[1.7] text-[#cfdbd1]">{view.summary}</p>
            </div>
          </div>
          <div className="view-columns grid grid-cols-2 gap-3 max-[760px]:grid-cols-1">
            {view.columns.map((column, columnIndex) => (
              <ul className="grid content-start gap-3 p-0" key={columnIndex}>
                {column.map((item) => (
                  <li className="flex min-h-[68px] items-center gap-3 rounded-xl border border-[#e3ebe3] bg-white px-4 py-3 text-[13px] leading-[1.5] text-ink-2 transition-colors hover:border-[#b6cbb8] hover:bg-[#fbfdfb] max-[480px]:min-h-[60px] max-[480px]:text-xs" key={item}>
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mint text-accent-ink" aria-hidden="true">
                      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                        <path d="m3.5 8.2 2.8 2.7 6.2-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
