import type { Metadata } from "next";
import SecondScreenShowcase from "./SecondScreenShowcase";

export const metadata: Metadata = {
  title: "The Second Screen — Koyote Lab",
  description: "A Koyote Lab portfolio case study on second-screen companions for GBA Duo and the design of their web showcase.",
};

export default function SecondScreenPage() {
  return <SecondScreenShowcase />;
}
