import { AsciiProvider } from "./components/template/theme/AsciiProvider";
import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google";
import SiteLogo from "./components/template/SiteLogo";
import { ThemeProvider } from "./components/template/theme/ThemeProvider";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

/* =========================
   FONTS
========================= */

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pressStart = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-press-start",
  preload: false,
});

/* =========================
   METADATA
========================= */

export const metadata: Metadata = {
  metadataBase: new URL("https://koyote.studio"),
  title: {
    default: "Koyote | Web design, brand systems & experiments",
    template: "%s | Koyote",
  },
  description:
    "Koyote is the studio of Vincent Lambour: web design and development, brand systems, strategy and experimental digital projects.",
  applicationName: "Koyote",
  authors: [{ name: "Vincent Lambour" }],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Koyote",
    title: "Koyote | Web design, brand systems & experiments",
    description:
      "Web design and development, brand systems, strategy and experimental digital projects by Vincent Lambour.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Koyote | Web design, brand systems & experiments",
    description:
      "Web design and development, brand systems, strategy and experimental digital projects by Vincent Lambour.",
  },
};

export const viewport: Viewport = {
  themeColor: "#070c18",
};

/* =========================
   ROOT LAYOUT
========================= */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${pressStart.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider>
          <AsciiProvider>{children}</AsciiProvider>
          <SiteLogo />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}