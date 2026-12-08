import type { HeadingLine } from "./types";

export const aboutSection = {
  label: "The editor",
  index: "04",
  headline: {
    lines: [
      { text: "Trained by deadlines." },
      { text: "Obsessed with rhythm.", variant: "italic" },
    ],
  },
  paragraphs: [
    "I started as an assistant in a two-room post house in Andheri, logging tapes at 2 a.m. for a travel show that paid by the episode. Nine years later the room is bigger and the deadlines are shorter, but the job hasn't changed: find the story, protect it, and don't let the edit get in the way.",
    "I cut narrative, brand and music work — usually as the only editor on the project, from assembly through to the final master. The best note I've ever received from a director: “It's shorter than I wrote it, and it's better.”",
  ],
  quote:
    "A cut is finished when removing one more frame would cost the scene something.",
  signature: "— Pranav",
  clientsLabel: "Selected clients",
  recognitionLabel: "Recognition",
  figure: {
    alt: "Pranav Kumar, video editor, at his editing desk lit by a monitor glow.",
    locationLabel: "Bay 02 — Mumbai",
    roleLabel: "Editor / Colourist",
  },
} satisfies {
  label: string;
  index: string;
  headline: { lines: HeadingLine[] };
  paragraphs: string[];
  quote: string;
  signature: string;
  clientsLabel: string;
  recognitionLabel: string;
  figure: { alt: string; locationLabel: string; roleLabel: string };
};

export const recognition = [
  { year: "2026", label: "Best Editing — Indie Shorts Festival, Mumbai" },
  { year: "2025", label: "Vimeo Staff Pick — Ashes & Amber" },
  { year: "2025", label: "Gold, Film Craft — Kyoorius Awards" },
  { year: "2024", label: "Official Selection — Dharamshala Film Festival" },
] as const;
