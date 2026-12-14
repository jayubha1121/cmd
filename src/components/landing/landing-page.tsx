import { ContactForm } from "@/components/landing/contact-form";
import { Header } from "@/components/landing/header";
import { HeroBoard } from "@/components/landing/hero-board";
import { LeaveRules, Modules, Security, FAQ, Ticker } from "@/components/landing/sections";
import { ViewsTabs } from "@/components/landing/views-tabs";
import { Workflow } from "@/components/landing/workflow";
import { Logo } from "@/components/landing/logo";
import { SectionLink } from "@/components/landing/section-link";
import { ScrollReveals } from "@/components/landing/scroll-reveals";

const footerGroups = [
  {
    title: "Explore",
    links: [
      ["Modules", "/modules"],
      ["Workflow", "/workflow"],
      ["Team views", "/views"],
      ["Leave", "/leave"],
    ],
  },
  {
    title: "Learn more",
    links: [
      ["Security", "/security"],
      ["FAQs", "/faq"],
      ["Book a demo", "/contact"],
    ],
  },
];

export function LandingPage() {
  return (
    <>
      <ScrollReveals />
      <Header />
      <main id="top">
        <section className="hero-section relative overflow-hidden bg-paper" aria-labelledby="hero-title">
          <div className="hero-shell mx-auto grid min-h-[660px] w-[calc(100%-64px)] max-w-[1280px] grid-cols-[minmax(0,0.98fr)_minmax(420px,1.02fr)] items-center gap-[clamp(40px,7vw,112px)] py-[74px] max-[1020px]:w-[calc(100%-48px)] max-[1020px]:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] max-[1020px]:gap-[clamp(24px,3.4vw,34px)] max-[760px]:min-h-0 max-[760px]:w-[calc(100%-40px)] max-[760px]:max-w-[600px] max-[760px]:grid-cols-1 max-[760px]:gap-11 max-[760px]:pb-[54px] max-[760px]:pt-[69px] max-[480px]:w-[calc(100%-36px)] max-[480px]:pt-[58px]">
            <div className="hero-copy max-w-[610px] motion-safe:animate-rise-in max-[760px]:max-w-[610px]">
              <p className="hero-eyebrow mb-0 flex items-center gap-[10px] text-[11px] font-medium uppercase tracking-[0.07em] text-accent-ink max-[480px]:text-[9px]"><span className="h-[7px] w-[7px] rounded-full bg-accent shadow-[0_0_0_4px_#D6F4DC]" /> Tasks · Time · People · Access</p>
              <h1 id="hero-title" className="mt-5 max-w-[660px] text-[clamp(52px,6.1vw,82px)] font-semibold leading-[0.99] tracking-[-0.065em] max-[1020px]:text-[clamp(47px,6vw,65px)] max-[760px]:mt-5 max-[760px]:max-w-[580px] max-[760px]:text-[clamp(47px,10vw,68px)] max-[480px]:text-[clamp(43px,12vw,55px)]">One place to run the <em className="font-semibold not-italic text-accent-ink">whole team.</em></h1>
              <p className="hero-description mb-0 mt-5 max-w-[520px] text-base leading-[1.8] text-ink-2 max-[760px]:max-w-[560px] max-[760px]:text-[15px] max-[480px]:text-sm">
                Assign work, track every hour, approve leave, keep company documents in order, and store credentials safely. Each person sees the view that fits their role.
              </p>
              <div className="hero-actions mt-[29px] flex flex-wrap gap-3 max-[480px]:items-stretch">
                <SectionLink className="button button-primary inline-flex min-h-12 items-center justify-center gap-4 rounded-full border border-transparent bg-ink px-[23px] text-[13px] font-semibold text-white no-underline transition duration-150 hover:-translate-y-px hover:bg-[#17452b] max-[480px]:min-h-[46px] max-[480px]:px-[15px] max-[480px]:text-[11px]" href="/contact">Book demo <span aria-hidden="true">↗</span></SectionLink>
                <SectionLink className="button button-outline inline-flex min-h-12 items-center justify-center gap-4 rounded-full border border-line bg-transparent px-[23px] text-[13px] font-semibold text-ink no-underline transition duration-150 hover:-translate-y-px hover:border-ink hover:bg-paper-2 max-[480px]:min-h-[46px] max-[480px]:px-[15px] max-[480px]:text-[11px]" href="/workflow">See how it works</SectionLink>
              </div>
              <ul className="trust-list mt-[43px] flex list-none flex-wrap gap-x-[23px] gap-y-3 border-t border-line pt-[21px] max-[760px]:mt-[30px] max-[760px]:gap-x-5 max-[480px]:gap-x-[15px]" aria-label="Key protections">
                <li className="flex items-center gap-2 text-[11px] font-medium text-ink-2 max-[480px]:text-[10px]"><span className="font-mono text-[9px] text-accent-ink">01</span> Role-based access</li>
                <li className="flex items-center gap-2 text-[11px] font-medium text-ink-2 max-[480px]:text-[10px]"><span className="font-mono text-[9px] text-accent-ink">02</span> Full audit trail</li>
                <li className="flex items-center gap-2 text-[11px] font-medium text-ink-2 max-[480px]:text-[10px]"><span className="font-mono text-[9px] text-accent-ink">03</span> Encrypted vault</li>
              </ul>
            </div>
            <div className="hero-visual relative flex justify-end py-[25px] pl-5 motion-safe:animate-rise-in-delayed max-[760px]:justify-center max-[760px]:px-[10px] max-[480px]:px-0">
              <div className="visual-orbit orbit-one pointer-events-none absolute right-[-60px] top-1/2 z-0 h-[570px] w-[570px] -translate-y-1/2 rounded-full border border-line motion-safe:animate-orbit-breathe max-[760px]:right-1/2 max-[760px]:translate-x-1/2" aria-hidden="true" />
              <div className="visual-orbit orbit-two pointer-events-none absolute right-[-10px] top-1/2 z-0 h-[470px] w-[470px] -translate-y-1/2 rounded-full border border-dashed border-line opacity-[0.65] motion-safe:animate-orbit-breathe-delayed max-[760px]:right-1/2 max-[760px]:translate-x-1/2" aria-hidden="true" />
              <HeroBoard />
            </div>
          </div>
          <div className="hero-bottom-rule mx-auto h-px w-[calc(100%-64px)] max-w-[1280px] bg-line max-[1020px]:w-[calc(100%-48px)] max-[760px]:w-[calc(100%-40px)] max-[760px]:max-w-[600px] max-[480px]:w-[calc(100%-36px)]" />
        </section>
        <Ticker />
        <Modules />
        <section className="section workflow-section overflow-x-clip bg-paper-2 py-[108px] max-[760px]:py-20 max-[480px]:py-[68px]" id="workflow" aria-labelledby="workflow-title">
          <div className="section-shell mx-auto w-[calc(100%-64px)] max-w-[1280px] max-[1020px]:w-[calc(100%-48px)] max-[760px]:w-[calc(100%-40px)] max-[760px]:max-w-[600px] max-[480px]:w-[calc(100%-36px)]">
            <div className="section-heading mb-[43px] max-[760px]:mb-8">
              <div className="heading-row mt-[15px] flex items-end justify-between gap-9 max-[760px]:mt-[13px] max-[760px]:block">
                <h2 id="workflow-title" className="max-w-[720px] text-[clamp(39px,4.4vw,60px)] font-semibold leading-[1.07] tracking-[-0.055em] max-[760px]:text-[clamp(39px,8vw,54px)] max-[480px]:text-[39px]">A task has a <em className="font-semibold not-italic text-accent-ink">clear next step.</em></h2>
                <p className="mb-[5px] max-w-[325px] text-sm leading-[1.8] text-ink-2 max-[760px]:mt-[14px]">Follow work from assignment through review, with the right context at every stage.</p>
              </div>
            </div>
            <Workflow />
          </div>
        </section>
        <section className="section views-section overflow-x-clip bg-[#f6f9f5] py-[108px] max-[760px]:py-20 max-[480px]:py-[68px]" id="views" aria-labelledby="views-title">
          <div className="section-shell mx-auto w-[calc(100%-64px)] max-w-[1280px] max-[1020px]:w-[calc(100%-48px)] max-[760px]:w-[calc(100%-40px)] max-[760px]:max-w-[600px] max-[480px]:w-[calc(100%-36px)]">
            <div className="section-heading mb-[43px] max-[760px]:mb-8">
              <p className="mb-3 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-ink">
                <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_0_4px_#D6F4DC]" />
                Role-based access
              </p>
              <div className="heading-row mt-[15px] flex items-end justify-between gap-9 max-[760px]:mt-[13px] max-[760px]:block">
                <h2 id="views-title" className="max-w-[720px] text-[clamp(39px,4.4vw,60px)] font-semibold leading-[1.07] tracking-[-0.055em] max-[760px]:text-[clamp(39px,8vw,54px)] max-[480px]:text-[39px]">One workspace.<br /><em className="font-semibold not-italic text-accent-ink">Different perspectives.</em></h2>
                <p className="mb-[5px] max-w-[325px] text-sm leading-[1.8] text-ink-2 max-[760px]:mt-[14px]">Give each role the tools and information they need to move work forward.</p>
              </div>
            </div>
            <ViewsTabs />
          </div>
        </section>
        <LeaveRules />
        <Security />
        <FAQ />
        <section className="contact-section overflow-x-clip bg-paper-2 py-[105px] max-[760px]:py-20" id="contact" aria-labelledby="contact-title">
          <div className="section-shell contact-layout mx-auto grid w-[calc(100%-64px)] max-w-[1280px] grid-cols-[0.78fr_1.22fr] gap-[clamp(45px,9vw,130px)] max-[1020px]:w-[calc(100%-48px)] max-[1020px]:gap-[42px] max-[760px]:w-[calc(100%-40px)] max-[760px]:max-w-[600px] max-[760px]:grid-cols-1 max-[760px]:gap-[33px] max-[480px]:w-[calc(100%-36px)]">
            <div className="contact-copy">
              <h2 id="contact-title" className="mb-[14px] mt-5 text-[clamp(45px,5vw,67px)] font-semibold leading-[1.04] tracking-[-0.065em] max-[760px]:text-[clamp(46px,5.2vw,76px)]">Book a <em className="font-semibold not-italic text-accent-ink">demo.</em></h2>
              <p className="contact-lede max-w-[400px] text-sm leading-[1.8] text-ink-2">Tell us about your team and we will set up a walkthrough for you.</p>
              <div className="demo-includes mt-[46px] border-t border-line pt-[17px] max-[760px]:mt-7">
                <span className="eyebrow-label block text-[9px] font-medium uppercase leading-[1.5] tracking-[0.09em] text-accent-ink">WHAT WE’LL COVER</span>
                <ul className="mt-[19px] grid list-none gap-3 p-0">
                  <li className="relative pl-[18px] text-xs text-ink-2 before:absolute before:left-0 before:top-[7px] before:h-[6px] before:w-[6px] before:rounded-full before:bg-accent">The modules and how they fit together</li>
                  <li className="relative pl-[18px] text-xs text-ink-2 before:absolute before:left-0 before:top-[7px] before:h-[6px] before:w-[6px] before:rounded-full before:bg-accent">The roles and what each person can see</li>
                  <li className="relative pl-[18px] text-xs text-ink-2 before:absolute before:left-0 before:top-[7px] before:h-[6px] before:w-[6px] before:rounded-full before:bg-accent">How your team would set up</li>
                </ul>
                <p className="mb-0 mt-[22px] text-[11px] font-semibold text-ink">We’ll agree on a time that works for you.</p>
              </div>
              <p className="contact-side-note mono mt-[75px] flex items-center justify-between text-[9px] tracking-[0.1em] text-[#758479] max-[760px]:hidden">START A CONVERSATION <span className="text-xl text-accent-ink">↘</span></p>
            </div>
            <div className="contact-form-wrap min-w-0 rounded-[10px] border border-line bg-white p-[clamp(23px,4vw,42px)] max-[480px]:px-[17px] max-[480px]:py-[21px]">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer overflow-x-clip bg-ink text-white">
        <div className="footer-top mx-auto grid w-[calc(100%-64px)] max-w-[1280px] grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,0.8fr))] items-start gap-[38px] border-b border-white/20 py-[48px] max-[1020px]:w-[calc(100%-48px)] max-[760px]:w-[calc(100%-40px)] max-[760px]:max-w-[600px] max-[760px]:grid-cols-1 max-[760px]:justify-items-center max-[760px]:gap-[30px] max-[760px]:pb-[43px] max-[480px]:w-[calc(100%-36px)] max-[480px]:pb-[34px] max-[480px]:pt-9">
          <div className="footer-brand max-[760px]:text-center">
            <Logo light />
            <p className="mt-[17px] max-w-[330px] text-xs leading-[1.8] text-[#c1ccc4] max-[760px]:mx-auto">
              A shared workspace to manage tasks, time, leave, documents and
              team access with a clear view for every role.
            </p>
            <span className="footer-tagline mono mt-[19px] inline-block text-[9px] tracking-[0.09em] text-[#9adaaa]">TASKS · TIME · PEOPLE · ACCESS</span>
          </div>
          {footerGroups.map((group) => (
            <nav className="footer-link-group grid justify-items-start gap-[13px] max-[760px]:justify-items-center max-[760px]:text-center" aria-label={group.title} key={group.title}>
              <h2 className="mb-[5px] text-[11px] font-semibold uppercase tracking-[0.09em] text-[#9adaaa]">{group.title}</h2>
              {group.links.map(([label, href]) => (
                <SectionLink className="text-xs text-[#e0e8e2] no-underline transition-colors hover:text-[#9adaaa]" key={href} href={href}>{label}</SectionLink>
              ))}
            </nav>
          ))}
          <div className="footer-contact grid justify-items-start gap-[13px] max-[760px]:justify-items-center max-[760px]:text-center">
            <h2 className="mb-[5px] text-[11px] font-semibold uppercase tracking-[0.09em] text-[#9adaaa]">Let’s talk</h2>
            <p className="mb-1 mt-0 max-w-[330px] text-xs leading-[1.8] text-[#c1ccc4] max-[760px]:mx-auto">See how Command Center can fit your team’s workflow.</p>
            <SectionLink className="text-xs font-semibold text-[#9adaaa] no-underline transition-colors hover:text-white" href="/contact">Get in touch <span aria-hidden="true">↗</span></SectionLink>
          </div>
        </div>
        <div className="footer-bottom mx-auto flex w-[calc(100%-64px)] max-w-[1280px] items-center justify-between gap-5 py-[18px] text-[#c1ccc4] max-[1020px]:w-[calc(100%-48px)] max-[760px]:w-[calc(100%-40px)] max-[760px]:max-w-[600px] max-[760px]:flex-col max-[760px]:gap-2 max-[760px]:text-center max-[480px]:w-[calc(100%-36px)]">
          <p className="mb-0 text-[11px]">© {new Date().getFullYear()} Command Center. All rights reserved.</p>
          <SectionLink className="text-[11px] text-[#e0e8e2] no-underline transition-colors hover:text-[#9adaaa]" href="/">Back to top ↑</SectionLink>
        </div>
      </footer>
    </>
  );
}
