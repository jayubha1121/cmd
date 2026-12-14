"use client";

import { useEffect, useState } from "react";

const taskRows = [
  { id: "DEPT-2026-0142", title: "Review quarterly plan", owner: "AM" },
  { id: "DEPT-2026-0143", title: "Prepare team handover", owner: "JL" },
  { id: "DEPT-2026-0144", title: "Update policy library", owner: "SK" },
];
const statuses = ["Assigned", "In progress", "Pending review", "Closed"];
const statusStyles = [
  "bg-mint text-[#15552b]",
  "bg-[#e9f1d8] text-[#52641a]",
  "bg-[#e3edf0] text-[#2e5966]",
  "bg-[#e8ece8] text-[#526157]",
];

export function HeroBoard() {
  const [phase, setPhase] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const statusTimer = window.setInterval(
      () => setPhase((value) => (value + 1) % statuses.length),
      2000,
    );
    return () => window.clearInterval(statusTimer);
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [running]);

  const displayTime = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(
    seconds % 60,
  ).padStart(2, "0")}`;

  return (
    <div className="sample-board relative z-[1] w-full max-w-[525px] animate-board-float rounded-xl border border-line bg-white px-6 pb-[17px] pt-[23px] shadow-[0_25px_70px_rgba(11,42,26,0.09)] max-[1020px]:px-[clamp(16px,2.2vw,24px)] max-[480px]:px-[15px] max-[480px]:pb-[14px] max-[480px]:pt-[17px]" role="region" aria-label="Sample task board">
      <div className="board-topline flex items-center justify-between border-b border-line pb-4">
        <span className="sample-label inline-flex items-center gap-[7px] font-mono text-[9px] uppercase tracking-[0.04em] text-ink-2"><span className="h-[6px] w-[6px] rounded-full bg-accent" /> Sample data</span>
        <span className="mono tiny font-mono text-[9px] text-[#6b7b70]">TEAM / 03 TASKS</span>
      </div>
      <div className="board-heading flex items-center justify-between py-[23px]">
        <div>
          <span className="eyebrow-label block text-[9px] font-medium uppercase leading-[1.5] tracking-[0.09em] text-accent-ink">MONDAY, 23 NOVEMBER</span>
          <h2 className="mb-0 mt-[5px] text-2xl font-semibold tracking-[-0.04em]">Team overview</h2>
        </div>
        <div className="avatar-stack flex pl-2" role="group" aria-label="Three team members">
          <span className="-ml-2 grid h-[31px] w-[31px] place-items-center rounded-full border-2 border-white bg-mint font-mono text-[8px] text-ink">AM</span><span className="-ml-2 grid h-[31px] w-[31px] place-items-center rounded-full border-2 border-white bg-[#e8eee1] font-mono text-[8px] text-ink">JL</span><span className="-ml-2 grid h-[31px] w-[31px] place-items-center rounded-full border-2 border-white bg-[#dbe8df] font-mono text-[8px] text-ink">SK</span>
        </div>
      </div>
      <div className="board-table-head mono flex justify-start gap-5 border-y border-line py-[9px] font-mono text-[8px] tracking-[0.08em] text-[#718075]">
        <span className="flex-1">WORK ITEM</span><span>STATUS</span>
      </div>
      <div className="task-list">
        {taskRows.map((row, index) => (
          <div className="task-row flex items-center justify-between gap-3 border-b border-[#e8eee8] py-[14px] max-[480px]:gap-[7px]" key={row.id}>
            <div className="task-name flex min-w-0 flex-col gap-[3px] text-xs font-medium text-ink max-[480px]:text-[10px]">
              <span className="task-id mono font-mono text-[8px] font-normal text-[#748278] max-[480px]:text-[7px]">{row.id}</span>
              <span>{row.title}</span>
            </div>
            <span className={`status-chip shrink-0 rounded-full px-2 py-[5px] text-[9px] font-semibold max-[480px]:px-[6px] max-[480px]:text-[8px] ${statusStyles[(phase + index) % statuses.length]}`}>
              {statuses[(phase + index) % statuses.length]}
            </span>
          </div>
        ))}
      </div>
      <div className="timer-card mt-4 flex items-center justify-between gap-[15px] rounded-lg border border-line bg-paper-2 px-[15px] py-[14px] max-[1020px]:flex-wrap max-[480px]:p-[11px]">
        <div className="timer-copy">
          <span className="eyebrow-label block text-[9px] font-medium uppercase leading-[1.5] tracking-[0.09em] text-accent-ink">TASK TIMER</span>
          <strong className="mono mt-[3px] block text-[23px] font-medium tracking-[0.02em]">{displayTime}</strong>
        </div>
        <div className="timer-controls flex items-center gap-2 max-[1020px]:flex-wrap max-[480px]:gap-[5px]">
          <button
            type="button"
            className="timer-main min-h-[34px] min-w-[62px] rounded-full border border-ink bg-ink text-[10px] font-semibold text-white max-[480px]:min-w-[53px]"
            onClick={() => setRunning((value) => !value)}
            aria-label={running ? "Pause timer" : "Start timer"}
          >
            {running ? "Pause" : "Start"}
          </button>
          <button
            type="button"
            className="timer-reset min-h-[34px] min-w-[62px] rounded-full border border-line bg-white text-[10px] font-semibold text-ink max-[480px]:min-w-[53px]"
            onClick={() => {
              setRunning(false);
              setSeconds(0);
            }}
          >
            Reset
          </button>
        </div>
      </div>
      <p className="board-footnote mb-0 mt-[13px] flex items-center gap-[7px] text-[9px] text-[#69786e]"><span className="live-dot h-[5px] w-[5px] rounded-full bg-accent" /> Statuses update as a sample</p>
    </div>
  );
}
