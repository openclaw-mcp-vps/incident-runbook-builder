import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Incident Runbook Builder",
  description: "Generate incident response runbooks from past incidents. Built for DevOps engineers and SREs."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ab3fbac5-379a-4d44-bffb-20037cf4f5a2"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
