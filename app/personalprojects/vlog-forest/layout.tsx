import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Vlog: forest",
  description: "Field notes on algorithmic work, design and code.",
  alternates: { canonical: "/personalprojects/vlog-forest" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
