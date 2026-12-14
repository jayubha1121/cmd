import { LeaveSummary } from "./leave-summary";

const shellClass = "mx-auto w-[calc(100%-64px)] max-w-[1280px] max-[1020px]:w-[calc(100%-48px)] max-[760px]:w-[calc(100%-40px)] max-[760px]:max-w-[600px] max-[480px]:w-[calc(100%-36px)]";
const sectionClass = "section overflow-x-clip py-[108px] max-[760px]:py-20 max-[480px]:py-[68px]";
const headingClass = "section-heading mb-[43px] max-[760px]:mb-8";
const headingRowClass = "heading-row mt-[15px] flex items-end justify-between gap-9 max-[760px]:mt-[13px] max-[760px]:block";
const headingTitleClass = "max-w-[720px] text-[clamp(39px,4.4vw,60px)] font-semibold leading-[1.07] tracking-[-0.055em] max-[760px]:text-[clamp(39px,8vw,54px)] max-[480px]:text-[39px]";
const headingDescriptionClass = "mb-[5px] max-w-[325px] text-sm leading-[1.8] text-ink-2 max-[760px]:mt-[14px]";

const moduleCards = [
  {
    number: "01",
    title: "Tasks",
    intro: "Keep every piece of work moving, visible and accountable.",
    bullets: ["Auto ticket IDs and a clear status flow, with reopen", "Estimated vs actual hours with an overrun flag", "Comments and status history"],
  },
  {
    number: "02",
    title: "Time and calendar",
    intro: "Connect each work session to the task it belongs to.",
    bullets: ["Start, pause and resume a timer on each task", "Calendar of hours logged per day", "Workload view to assign work fairly"],
  },
  {
    number: "03",
    title: "Overview",
    intro: "See what needs attention across the team at a glance.",
    bullets: ["Counts for open, in progress, pending review and overdue", "My workload and tasks I assigned", "Recent activity feed"],
  },
  {
    number: "04",
    title: "Projects and notes",
    intro: "Keep plans and useful context close to the work.",
    bullets: ["Projects with status, deadline and allocated hours", "Searchable notes", "Filter notes by employee"],
  },
  {
    number: "05",
    title: "Leave",
    intro: "Make time-off requests clear for everyone involved.",
    bullets: ["Casual and emergency types, including half days", "Paid vs LOP split with a stated reason", "Approve or reject with a required note"],
  },
  {
    number: "06",
    title: "Documents and policies",
    intro: "Keep employee documents and company guidance in order.",
    bullets: ["Approve, reject or edit employee uploads", "Document history and preview", "Searchable policy library"],
  },
  {
    number: "07",
    title: "Credential vault",
    intro: "Store credentials with access controls and an audit trail.",
    bullets: ["AES-256-GCM encryption at rest", "Masked by default and logged when revealed", "Admin-only entries hidden from their owner"],
  },
  {
    number: "08",
    title: "Offer letters",
    intro: "Prepare letters consistently and keep a record of each copy.",
    bullets: ["Template managed in settings", "PDF download and preview", "Download history for each letter"],
  },
  {
    number: "09",
    title: "Integrations",
    intro: "Keep connected services and renewal dates in view.",
    bullets: ["Active, expiring soon and expired states", "Renewal reminders before due dates", "Cost, billing cycle and renewal history"],
  },
];

const leaveRules = [
  ["R1", "Weekend boundaries", "Leave cannot start or end on a Saturday or Sunday."],
  ["R2", "Friday and Monday rule", "Weekends between leave days follow the sandwich rule."],
  ["R3", "Balance and LOP", "Days past the annual balance count as loss of pay. An admin can change the split with a reason."],
  ["R4", "No overlaps", "A new request cannot overlap a pending or approved one."],
];

const securityFacts = [
  ["256-bit", "encryption", "Vault secrets use AES-256-GCM at rest; passwords are stored hashed."],
  ["Every", "reveal logged", "Each vault reveal is written to the audit log."],
  ["Access", "ends on offboarding", "Sessions end and vault entries freeze, and admins keep access for handover."],
  ["Role", "checks on the server", "Admin pages are blocked for regular users on the server, not just hidden in the menu."],
];

const questions = [
  ["Can anyone sign up on their own?", "No. Only the first Super Admin is set up on first run. After that, admins create every account."],
  ["Do I need to install anything?", "No. It runs in the browser on desktop, tablet and phone."],
  ["How does time tracking work?", "Each task has start, pause, resume and complete actions, and each session is saved against that task."],
  ["Who can see vault passwords?", "Each person sees their own vault. Admins can add entries for a user, but admin-only entries are hidden from the owner. Every reveal is logged."],
  ["What happens when someone leaves?", "An admin offboards the account. Active sessions end right away and vault entries freeze."],
];

export function Ticker() {
  const modules = ["Tasks", "Time", "Projects", "Leave", "Documents", "Vault", "Offer letters", "Integrations"];
  return (
    <div className="ticker overflow-hidden border-b border-line bg-paper-2 py-5" role="region" aria-label="Modules include tasks, time, projects, leave, documents, vault, offer letters and integrations">
      <div className="ticker-track flex w-max will-change-transform motion-safe:animate-ticker-scroll motion-reduce:animate-none hover:[animation-play-state:paused]" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div className="ticker-group flex min-w-screen flex-[0_0_max-content] items-center justify-around motion-reduce:hidden" key={copy}>
            {modules.map((module) => (
              <span className="ticker-item inline-flex items-center gap-[14px] whitespace-nowrap px-[26px] text-xs font-medium text-ink-2" key={`${copy}-${module}`}>
                <i className="h-[6px] w-[6px] rounded-full bg-accent" />{module}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Modules() {
  return (
    <section className={`${sectionClass} section-modules bg-paper`} id="modules" aria-labelledby="modules-title">
      <div className={`section-shell ${shellClass}`}>
        <div className={headingClass}>
          <div className={headingRowClass}>
            <h2 id="modules-title" className={headingTitleClass}>The work, all in <em className="font-semibold not-italic text-accent-ink">one place.</em></h2>
          </div>
        </div>
        <div className="module-grid grid grid-cols-3 border-l border-t border-line max-[1020px]:grid-cols-2 max-[760px]:grid-cols-1">
          {moduleCards.map((card) => (
            <article className="module-card min-h-[277px] border-b border-r border-line bg-paper-2 p-[25px] transition duration-200 hover:-translate-y-1 hover:bg-[#e9f1e7] hover:shadow-[0_14px_28px_rgba(11,42,26,0.08)] max-[1020px]:px-[19px] max-[760px]:min-h-0 max-[760px]:px-[17px] max-[760px]:py-[21px] max-[480px]:min-h-0 max-[480px]:p-[21px]" key={card.number}>
              <div className="module-card-top flex items-center justify-between">
                <span className="mono card-number font-mono text-[10px] text-accent-ink">{card.number}</span>
                <span className="module-mark text-[17px] text-[#738477]" aria-hidden="true">↗</span>
              </div>
              <h3 className="mb-[6px] mt-6 text-[22px] font-semibold tracking-[-0.035em] max-[760px]:text-xl max-[480px]:mt-[18px]">{card.title}</h3>
              <p className="module-intro mb-0 min-h-[43px] text-xs leading-[1.65] text-ink-2 max-[760px]:min-h-0">{card.intro}</p>
              <ul className="mt-4 grid list-none gap-[7px] border-t border-line pt-[13px]">
                {card.bullets.map((bullet) => <li className="relative pl-[13px] text-[10px] leading-[1.5] text-ink-2 before:absolute before:left-0 before:top-[6px] before:h-1 before:w-1 before:rounded-full before:bg-accent" key={bullet}>{bullet}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LeaveRules() {
  return (
    <section className={`${sectionClass} leave-section bg-paper-2`} id="leave" aria-labelledby="leave-title">
      <div className={`section-shell ${shellClass}`}>
        <div className={headingClass}>
          <div className={headingRowClass}>
            <h2 id="leave-title" className={headingTitleClass}>Clear rules. <em className="font-semibold not-italic text-accent-ink">Fewer surprises.</em></h2>
            <p className={headingDescriptionClass}>Make requests easier to understand, review and resolve.</p>
          </div>
        </div>
        <div className="leave-layout grid grid-cols-[1.15fr_0.85fr] items-center gap-[clamp(35px,8vw,120px)] max-[1020px]:gap-[clamp(28px,5vw,52px)] max-[760px]:grid-cols-1 max-[760px]:gap-7">
          <div className="leave-rules border-t border-line">
            {leaveRules.map(([id, title, text]) => (
              <article className="leave-rule grid grid-cols-[50px_1fr] gap-3 border-b border-line py-[18px] max-[480px]:grid-cols-[34px_1fr] max-[480px]:gap-2" key={id}>
                <span className="mono rule-id pt-0.5 font-mono text-[10px] text-accent-ink">{id}</span>
                <div><h3 className="mb-1 text-[13px] font-semibold">{title}</h3><p className="mb-0 max-w-[450px] text-xs leading-[1.65] text-ink-2">{text}</p></div>
              </article>
            ))}
          </div>
          <LeaveSummary />
        </div>
      </div>
    </section>
  );
}

export function Security() {
  return (
    <section className={`${sectionClass} security-section bg-ink text-white`} id="security" aria-labelledby="security-title">
      <div className={`section-shell ${shellClass}`}>
        <div className={headingClass}>
          <div className={headingRowClass}>
            <h2 id="security-title" className="max-w-[720px] text-[clamp(39px,4.4vw,60px)] font-semibold leading-[1.07] tracking-[-0.055em] text-white max-[760px]:text-[clamp(39px,8vw,54px)] max-[480px]:text-[39px]">Access with <em className="font-semibold not-italic text-white">accountability.</em></h2>
            <p className="mb-[5px] max-w-[325px] text-sm leading-[1.8] text-[#bdc9c0] max-[760px]:mt-[14px]">Controls that are visible in the way the team works.</p>
          </div>
        </div>
        <div className="security-grid grid grid-cols-4 border-t border-white/25 max-[1020px]:grid-cols-2 max-[760px]:grid-cols-1">
          {securityFacts.map(([lead, title, detail], index) => (
            <article className={`security-fact min-h-[235px] py-[22px] pr-[22px] max-[1020px]:min-h-0 max-[1020px]:pr-[15px] max-[1020px]:odd:pl-0 max-[1020px]:odd:border-l-0 max-[1020px]:even:border-l max-[1020px]:even:border-white/25 max-[1020px]:even:pl-[22px] max-[760px]:border-0 max-[760px]:border-b max-[760px]:border-white/25 max-[760px]:py-5 max-[760px]:pl-0 ${index > 0 ? "border-l border-white/25 pl-[22px] max-[1020px]:pl-[15px] max-[760px]:border-l-0 max-[760px]:pl-0" : ""}`} key={title}>
              <span className="mono fact-number font-mono text-[10px] text-[#9adaaa]">0{index + 1}</span>
              <h3 className="mb-[11px] mt-8 text-[clamp(21px,2.1vw,27px)] font-medium leading-[1.2] tracking-[-0.035em] max-[760px]:mb-2 max-[760px]:mt-6 max-[480px]:mb-2 max-[480px]:mt-[17px] max-[480px]:text-2xl"><strong className="font-semibold text-[#9adaaa]">{lead}</strong><br />{title}</h3>
              <p className="mb-0 text-[11px] leading-[1.75] text-[#c1ccc4]">{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section className={`${sectionClass} faq-section bg-paper`} id="faq" aria-labelledby="faq-title">
      <div className={`section-shell faq-layout grid grid-cols-[0.8fr_1.2fr] gap-[clamp(45px,10vw,150px)] max-[1020px]:gap-[clamp(28px,5vw,52px)] max-[760px]:grid-cols-1 max-[760px]:gap-[30px] ${shellClass}`}>
        <div className="faq-heading">
          <h2 id="faq-title" className="mt-[22px] text-[clamp(40px,4.4vw,57px)] font-semibold leading-[1.07] tracking-[-0.055em]">A few things<br className="max-[760px]:hidden" /><em className="font-semibold not-italic text-accent-ink">worth knowing.</em></h2>
        </div>
        <div className="faq-list border-t border-line">
          {questions.map(([question, answer]) => (
            <details className="group border-b border-line" key={question}>
              <summary className="flex min-h-[67px] cursor-pointer list-none items-center justify-between gap-5 py-[14px] text-sm font-semibold marker:hidden max-[480px]:min-h-[62px] max-[480px]:text-xs">{question}<span className="relative h-[18px] w-[18px] shrink-0 before:absolute before:left-[3px] before:top-2 before:h-px before:w-3 before:bg-accent-ink before:content-[''] after:absolute after:left-[3px] after:top-2 after:h-px after:w-3 after:rotate-90 after:bg-accent-ink after:transition-transform after:content-[''] group-open:after:rotate-0" aria-hidden="true" /></summary>
              <p className="mb-[19px] -mt-0.5 mr-[30px] max-w-[580px] text-[13px] leading-[1.8] text-ink-2 max-[480px]:text-xs">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
