import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutTest from "./AboutTest";

/* TEST PAGE: visible on the local dev server only, never on the live site. */
export const metadata: Metadata = { title: "About me phone test", robots: { index: false, follow: false } };

export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return <AboutTest />;
}
