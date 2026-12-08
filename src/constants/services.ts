import type { SectionHeadingData } from "./types";

export const servicesSection = {
  heading: {
    index: "02",
    label: "Capabilities",
    lines: [
      { text: "Everything that" },
      { text: "happens after the shoot." },
    ],
    description:
      "I work as an extension of the production — one person who can take rushes and hand back the finished film, without a relay race between five vendors.",
    meta: "Six disciplines / One timeline",
  } satisfies SectionHeadingData,
  toolkitLabel: "Toolkit",
  handoverNote: "Project files handed over on delivery",
} as const;

export const services = [
  {
    index: "01",
    title: "Story & Structure",
    description:
      "Assembly, paper edits and the hard conversations. I find the film hiding inside the rushes, then cut the version that survives a room full of opinions.",
    tags: ["Assembly", "Paper edit", "Story consulting"],
  },
  {
    index: "02",
    title: "Commercial & Brand Films",
    description:
      "Performance-led editorial built for a 1.5-second hook without losing the brand's voice. Delivered with every aspect ratio the media plan asks for.",
    tags: ["Pre-roll", "Cutdowns", "Vertical"],
  },
  {
    index: "03",
    title: "Music Videos & Films",
    description:
      "Cutting to music is a different grammar. Beat mapping, performance selects and a rhythm that holds up on the tenth watch, not just the first.",
    tags: ["Beat mapping", "Performance", "Narrative"],
  },
  {
    index: "04",
    title: "Colour Grade",
    description:
      "Primary and secondary grading in Resolve — from naturalistic skin tones to a full bleach-bypass look. Every project finished in a calibrated suite.",
    tags: ["Primary", "Secondary", "Look dev"],
  },
  {
    index: "05",
    title: "Sound Design & Mix",
    description:
      "Dialogue cleanup, foley, atmosphere and a mix that translates from a phone speaker to a festival room. Half of the edit is what you hear.",
    tags: ["Dialogue", "Foley", "Stereo & 5.1"],
  },
  {
    index: "06",
    title: "Motion & Titles",
    description:
      "Title cards, lower thirds and graphic systems that feel designed rather than defaulted. Delivered as editable AE comps with a clear handover.",
    tags: ["Kinetic type", "Titles", "AE comps"],
  },
] as const;

export const tools = [
  "Premiere Pro",
  "DaVinci Resolve",
  "After Effects",
  "Pro Tools",
  "Audition",
  "Frame.io",
  "Cinema 4D",
] as const;
