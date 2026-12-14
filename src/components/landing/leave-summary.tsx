export function LeaveSummary() {
  return (
    <aside className="leave-summary w-full max-w-[415px] animate-rise-in-late justify-self-end rounded-[9px] border border-line bg-white p-[26px] max-[760px]:max-w-none max-[480px]:p-5" aria-label="Sample leave summary">
      <div className="summary-header flex items-center justify-between">
        <span className="eyebrow-label block text-[9px] font-medium uppercase leading-[1.5] tracking-[0.09em] text-accent-ink">ANNUAL LEAVE</span>
        <span className="sample-label rounded bg-paper-2 px-2 py-1.5 font-mono text-[8px] uppercase tracking-[0.04em] text-ink-2">Sample figures</span>
      </div>
      <div className="summary-days mt-[26px] flex items-baseline gap-[11px]">
        <strong className="mono text-[43px] font-medium tracking-[-0.07em]">12.5</strong>
        <span className="text-xs text-ink-2">days requested</span>
      </div>
      <div className="leave-bar mt-[21px] flex h-3 overflow-hidden rounded-full bg-line" role="img" aria-label="10 paid days and 2.5 days loss of pay">
        <span className="paid-part h-full w-4/5 origin-left animate-grow-bar bg-accent" />
        <span className="lop-part h-full w-1/5 bg-[#aab9a8]" />
      </div>
      <div className="leave-legend mt-[17px] flex justify-start gap-[25px] max-[480px]:gap-[13px]">
        <span className="flex items-center gap-[7px] text-[10px] text-ink-2"><i className="h-[7px] w-[7px] rounded-sm bg-accent" /> Paid <strong className="ml-0.5 text-[10px] text-ink">10 days</strong></span>
        <span className="flex items-center gap-[7px] text-[10px] text-ink-2"><i className="h-[7px] w-[7px] rounded-sm bg-[#aab9a8]" /> LOP <strong className="ml-0.5 text-[10px] text-ink">2.5 days</strong></span>
      </div>
      <div className="summary-rule my-[22px] h-px bg-line" />
      <p className="mb-0 text-[10px] text-ink-2">Split shown with a stated reason</p>
    </aside>
  );
}
