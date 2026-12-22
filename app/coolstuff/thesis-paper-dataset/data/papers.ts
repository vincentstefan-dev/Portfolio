// app/coolstuff/thesis-paper-dataset/data/papers.ts

import type { LegacyPaper } from "../types/paper";

export const STORAGE_KEY = "thesis-paper-dataset";

export async function loadOriginalPapers(): Promise<LegacyPaper[]> {
  const { default: papers } = await import("../papers.json");
  return papers as LegacyPaper[];
}