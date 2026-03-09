import { readFileSync } from "node:fs";
import path from "node:path";
import { listBriefings, listSnapshots } from "@/lib/store";
import { runDriftCoreIngest } from "@/lib/drift-core/workflow";

function fixture(file: string) {
  return readFileSync(path.join(process.cwd(), "fixtures", "policies", file), "utf8");
}

export async function ensureSeedData() {
  if (listSnapshots().length > 0 || listBriefings().length > 0) {
    return;
  }
  if (activeSeedRun) {
    await activeSeedRun;
    return;
  }

  activeSeedRun = (async () => {
    const sources = [
      {
        sourceId: "ca-ab1482",
        title: "AB 1482 Rent Cap and Just-Cause",
        jurisdiction: "CA" as const,
        sourceUrl:
          "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=1947.12&lawCode=CIV",
        versions: [
          { tag: "2025-10", publishedAt: "2025-10-01", file: "ca-ab1482-v1.txt" },
          { tag: "2026-02", publishedAt: "2026-02-15", file: "ca-ab1482-v2.txt" }
        ]
      },
      {
        sourceId: "sf-rent-ordinance",
        title: "San Francisco Rent Ordinance Relocation Timing",
        jurisdiction: "SF" as const,
        sourceUrl: "https://www.sf.gov/departments/rent-board",
        versions: [
          { tag: "2025-11", publishedAt: "2025-11-01", file: "sf-rent-ordinance-v1.txt" },
          { tag: "2026-02", publishedAt: "2026-02-20", file: "sf-rent-ordinance-v2.txt" }
        ]
      },
      {
        sourceId: "sf-rent-faq",
        title: "San Francisco Rent Board FAQ Update",
        jurisdiction: "SF" as const,
        sourceUrl: "https://www.sf.gov/rent-board-questions-and-answers",
        versions: [
          { tag: "2025-12", publishedAt: "2025-12-03", file: "sf-rent-faq-v1.txt" },
          { tag: "2026-02", publishedAt: "2026-02-25", file: "sf-rent-faq-v2.txt" }
        ]
      }
    ];

    for (const source of sources) {
      for (const version of source.versions) {
        await runDriftCoreIngest({
          sourceId: source.sourceId,
          title: source.title,
          jurisdiction: source.jurisdiction,
          sourceUrl: source.sourceUrl,
          versionTag: version.tag,
          publishedAt: version.publishedAt,
          content: fixture(version.file)
        });
      }
    }
  })().finally(() => {
    activeSeedRun = null;
  });

  await activeSeedRun;
}

let activeSeedRun: Promise<void> | null = null;
