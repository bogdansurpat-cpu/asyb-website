import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "A.Sy.B Automation Systems",
  description: "PLC programming, industrial automation, and system integration for every industry.",
  viewport: "width=device-width, initial-scale=1",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
