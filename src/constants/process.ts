import type { SectionHeadingData } from "./types";

export const processSection = {
  heading: {
    index: "03",
    label: "Process",
    lines: [{ text: "Four weeks." }, { text: "Zero surprises." }],
    description:
      "A fixed cadence, documented at every step. You always know what version you're watching, what changed, and what happens next.",
    meta: "Typical turnaround: 3 — 6 weeks",
  } satisfies SectionHeadingData,
  footnote:
    "Every project includes two structured review rounds, archival project files and a 30-day cutdown window.",
  cta: { label: "Book a kickoff call", href: "#contact" },
} as const;

export const processSteps = [
  {
    index: "01",
    title: "Brief",
    schedule: "Week 0",
    description:
      "A 30-minute call, references, rushes and the deadline. I come back with a one-page plan: structure, tone, risks and what I need from you.",
  },
  {
    index: "02",
    title: "Assembly",
    schedule: "Weeks 1–2",
    description:
      "Every usable take gets watched. The first cut goes long on purpose — it's easier to remove a good scene than to invent a missing one.",
  },
  {
    index: "03",
    title: "Refinement",
    schedule: "Week 3",
    description:
      "Two structured review rounds with timestamped notes in frame.io. Picture is locked only when the story holds without music.",
  },
  {
    index: "04",
    title: "Finish",
    schedule: "Week 4",
    description:
      "Grade, sound, titles and masters — conformed, QC'd and delivered in every ratio and codec on your list. Archival project handover included.",
  },
] as const;
