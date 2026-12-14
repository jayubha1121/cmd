import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

const siteUrl = "https://commandcenter.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Command Center: Tasks, Team and Access",
  description:
    "Assign work, track time, manage leave and keep team access in one clear place with Command Center.",
  openGraph: {
    title: "Command Center: Tasks, Team and Access",
    description:
      "A clear place to run tasks, time, people and access across your team.",
    url: siteUrl,
    siteName: "Command Center",
    type: "website",
  },
};

const softwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Command Center",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "A team workspace for tasks, time, people, documents and access.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={nunito.variable}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplication) }}
        />
      </body>
    </html>
  );
}
