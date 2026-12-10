import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About me",
  description:
    "Who is behind Koyote: services, working process and selected projects.",
  alternates: { canonical: "/aboutme" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
