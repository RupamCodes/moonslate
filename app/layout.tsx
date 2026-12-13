import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "MOONSLATE — Release Management",
  description:
    "MOONSLATE is the release-management dashboard for a fictional AI film and music studio. From production to premiere.",
  applicationName: "MOONSLATE",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#101010",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-ink text-paper antialiased">{children}</body>
    </html>
  );
}
