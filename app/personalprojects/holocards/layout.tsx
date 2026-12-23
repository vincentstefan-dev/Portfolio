import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "HOLOCARDS",
  description: "Hand-drawn holographic trading cards by Koyote.",
  alternates: { canonical: "/personalprojects/holocards" },
};

/* lets the page colour run under the phone's browser bars */
export const viewport: Viewport = { themeColor: "#070c18", viewportFit: "cover" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
