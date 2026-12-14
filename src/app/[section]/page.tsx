import { notFound } from "next/navigation";
import { LandingPage } from "@/components/landing/landing-page";
import { ScrollToSection } from "@/components/landing/scroll-to-section";

const sections = [
  "modules",
  "workflow",
  "views",
  "leave",
  "security",
  "faq",
  "contact",
];

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map((section) => ({ section }));
}

export default function SectionPage({
  params,
}: {
  params: { section: string };
}) {
  if (!sections.includes(params.section)) notFound();

  return (
    <>
      <ScrollToSection section={params.section} />
      <LandingPage />
    </>
  );
}
