import type { Metadata } from "next";
import type { ReactNode } from "react";
import SiteHeader from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Darryl Eason — CS Student",
    template: "%s — Darryl Eason",
  },
  description:
    "The portfolio of Darryl Eason, an honors computer science student and aspiring software engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <SiteHeader />
        {children}
        <footer className="site-footer container">
          <span>2026 Darryl Eason</span>
        </footer>
      </body>
    </html>
  );
}
