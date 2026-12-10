import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "The Laboratory",
  description:
    "Experiments and small tools from the Koyote lab: pixel art, background remover, themes and more.",
  alternates: { canonical: "/coolstuff" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
