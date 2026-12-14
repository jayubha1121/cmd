"use client";

import { useEffect, useState } from "react";

const stages = [
  {
    title: "Assigned",
    detail:
      "An admin creates the task, sets priority, due date and estimate, then assigns it to one person.",
  },
  {
    title: "In progress",
    detail:
      "The assignee starts the timer. Each session is stored against the task, and overruns are flagged.",
  },
  {
    title: "On hold",
    detail: "Work can pause with a reason. The clock stops until the task resumes.",
  },
  {
    title: "Pending review",
    detail: "The assignee marks the work complete. It waits in a review queue for an admin.",
  },
  {
    title: "Closed",
    detail:
      "The admin approves and closes the task. If changes are needed, it reopens.",
  },
];

export function Workflow() {
  const [active, setActive] = useState(0);
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    if (interacted) return;
    const timer = window.setInterval(
      () => setActive((value) => (value + 1) % stages.length),
      4000,
    );
    return () => window.clearInterval(timer);
  }, [interacted]);

  return (
    <div className="workflow-layout grid grid-cols-[1.03fr_0.97fr] items-stretch gap-[clamp(30px,7vw,104px)] max-[1020px]:gap-[clamp(28px,5vw,52px)] max-[760px]:grid-cols-1 max-[760px]:gap-7">
      <div className="stage-list border-t border-line" role="group" aria-label="Task stages">
        {stages.map((stage, index) => (
          <button
            type="button"
            className={`stage-button group grid min-h-[66px] w-full grid-cols-[52px_1fr_30px] items-center gap-[10px] border-0 border-b border-line bg-transparent pr-[15px] text-left text-[17px] font-medium transition-[color,padding] duration-150 hover:pl-[10px] hover:text-ink max-[480px]:min-h-[60px] max-[480px]:grid-cols-[36px_1fr_22px] max-[480px]:text-[15px] ${active === index ? "is-active pl-[10px] text-ink" : "text-ink-2"}`}
            key={stage.title}
            aria-pressed={active === index}
            onClick={() => {
              setInteracted(true);
              setActive(index);
            }}
          >
            <span className="stage-number mono font-mono text-[10px] text-accent-ink">0{index + 1}</span>
            <span>{stage.title}</span>
            <span className={`stage-arrow text-right text-base text-[#7d8c81] transition-opacity duration-150 ${active === index ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} aria-hidden="true">↗</span>
          </button>
        ))}
      </div>
      <div className="stage-detail flex min-h-[285px] flex-col justify-center border border-line bg-white px-[clamp(25px,4vw,52px)] py-[35px] max-[760px]:min-h-[250px] max-[480px]:px-[23px] max-[480px]:py-[27px]" aria-live="polite">
        <span className="eyebrow-label block text-[9px] font-medium uppercase leading-[1.5] tracking-[0.09em] text-accent-ink">STAGE 0{active + 1} / 05</span>
        <h3 className="mb-[11px] mt-[10px] text-[clamp(27px,3vw,38px)] font-semibold tracking-[-0.04em]">{stages[active].title}</h3>
        <p className="mb-0 min-h-[74px] max-w-[430px] text-sm leading-[1.8] text-ink-2">{stages[active].detail}</p>
        <div className="stage-progress mt-[25px] flex gap-[5px]" aria-hidden="true">
          {stages.map((stage, index) => (
            <span className={`h-[3px] flex-1 ${index <= active ? "bg-accent" : "bg-line"}`} key={stage.title} />
          ))}
        </div>
        <p className="small-note mb-0 mt-3 text-[10px] text-[#647469]">A closed task can reopen.</p>
      </div>
    </div>
  );
}
