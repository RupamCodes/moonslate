import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans-loaded",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DI Suite — Mastering Release Console",
  description:
    "DI Suite is a professional creative production console for release management. Track your creative pipeline from development through delivery.",
  applicationName: "DI Suite",
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0B0C0F",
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
    <html
      lang="en"
      className={`h-full ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-full bg-ink text-paper antialiased selection:bg-amber/30 selection:text-paper">
        {children}
      </body>
    </html>
  );
}
