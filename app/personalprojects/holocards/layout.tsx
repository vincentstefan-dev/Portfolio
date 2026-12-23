import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HOLOCARDS",
  description: "Hand-drawn holographic trading cards by Koyote.",
  alternates: { canonical: "/personalprojects/holocards" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
