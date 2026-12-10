import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Selected projects, brand systems and websites by Koyote.",
  alternates: { canonical: "/portfolio" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
