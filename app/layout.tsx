import type { Metadata } from "next";
import { Hanken_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

// Both variable fonts, both above the fold (H1 in Hanken, wordmark in Unbounded), so both preload.
// The knockout words don't use Unbounded at all: they're outlines (lib/knockout-paths.ts).
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });
const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], weight: ["700"] });

export const metadata: Metadata = {
  title: "Brevity — Every meeting, cut to what ships.",
  description:
    "Brevity turns raw meeting transcripts into a two-line summary, owned action items, and a Slack post. A fictional product — Design Engineering concept showcase.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hanken.variable} ${unbounded.variable} antialiased`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
