import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Personal projects and notes from Koyote.",
  alternates: { canonical: "/personalprojects" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
