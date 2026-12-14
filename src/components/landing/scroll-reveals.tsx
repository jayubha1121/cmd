"use client";

import { useEffect } from "react";

const revealGroups = [
  {
    selector: ".section-heading, .leave-rule, .contact-copy, .footer-brand, .faq-list details:nth-child(odd)",
    motion: "left",
  },
  {
    selector: ".stage-detail, .contact-form-wrap, .footer-contact, .faq-list details:nth-child(even)",
    motion: "right",
  },
  {
    selector: ".module-card, .security-fact, .view-tabs",
    motion: "scale",
  },
  {
    selector: ".stage-list, .footer-link-group",
    motion: "up",
  },
];

const revealStyles = {
  left: ["-translate-x-[30px]", "translate-x-0"],
  right: ["translate-x-[30px]", "translate-x-0"],
  up: ["translate-y-6", "translate-y-0"],
  scale: ["scale-[0.94]", "scale-100"],
} as const;

type RevealMotion = keyof typeof revealStyles;

export function ScrollReveals() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        const motion = element.dataset.reveal as RevealMotion;
        const [initialTransform, visibleTransform] = revealStyles[motion];
        element.classList.remove("opacity-0", initialTransform);
        element.classList.add("is-visible", "opacity-100", visibleTransform);
        observer.unobserve(element);
      });
    }, { rootMargin: "0px 0px -80px 0px" });

    revealGroups.forEach(({ selector, motion }) => {
      document.querySelectorAll<HTMLElement>(selector).forEach((element) => {
        element.dataset.reveal = motion;
        const [initialTransform] = revealStyles[motion as RevealMotion];
        element.classList.add(
          "opacity-0",
          "transform",
          "will-change-transform",
          "transition-[opacity,transform]",
          "duration-[650ms]",
          "ease-[cubic-bezier(0.2,0.75,0.25,1)]",
          "[transition-delay:var(--reveal-delay,0ms)]",
          "motion-reduce:opacity-100",
          "motion-reduce:transform-none",
          "motion-reduce:transition-none",
          initialTransform,
        );
        const siblings = element.parentElement
          ? Array.from(element.parentElement.children)
          : [];
        const index = siblings.indexOf(element);
        element.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 75}ms`);
        observer.observe(element);
      });
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
