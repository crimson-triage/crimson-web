import type { Metadata } from "next";
import { Figtree, Geist, Geist_Mono, Urbanist } from "next/font/google";
import "./globals.css";

const body = Geist({ subsets: ["latin"], variable: "--font-body" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });
const heading = Figtree({ subsets: ["latin"], variable: "--font-heading" });
const wordmark = Urbanist({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-wordmark",
});

const fontVars = [body, mono, heading, wordmark].map((f) => f.variable).join(" ");

export const metadata: Metadata = {
  title: "Crimson",
  description: "AI-assisted dental case triage for clinics.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVars}>
      <body>{children}</body>
    </html>
  );
}