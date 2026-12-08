import type { Project, SectionHeadingData } from "./types";

/** Section chrome and labels for the work index. */
export const workSection = {
  heading: {
    index: "01",
    label: "Selected work",
    lines: [
      { text: "Five cuts that" },
      { text: "earned the silence.", variant: "outline" },
    ],
    description:
      "A short list, deliberately. Each project below shipped, screened or ran — with the edit, grade and mix finished in house.",
    meta: "2024 — 2026 / 05 projects",
  } satisfies SectionHeadingData,
  filterLabel: "Filter",
  filterAll: "All work",
  archiveNote:
    "All work is client-owned. Stills and titles shared with permission.",
  cardCtaFeature: "View breakdown",
  cardCta: "Breakdown",
  cardAriaLabel: "View breakdown of",
  projectCodePrefix: "PRJ_",
  dialog: {
    close: "Close project details",
    closeLabel: "Close",
    delivered: "Delivered",
    credits: "Credits",
    startSimilar: "Start a similar project",
    watch: "Watch the film",
    details: {
      client: "Client",
      role: "Role",
      format: "Format",
      runtime: "Runtime",
    },
    previous: "Previous project",
    next: "Next project",
    keyboardHint: "← → to browse · Esc to close",
  },
} as const;

/**
 * Case studies, in display order. The first entry is the hero project.
 *
 * `watchUrl` is optional — leave it out and the "Watch the film" link is not
 * rendered. See `data.md`.
 */
export const projects: Project[] = [
  {
    id: "night-shift",
    index: "01",
    title: "Night Shift",
    client: "Terra Films",
    category: "Short Film",
    year: "2026",
    runtime: "14:20",
    role: "Editor · Colourist",
    format: "4K · 2.39:1 · Dolby 5.1",
    image: "/images/hero-street.jpg",
    alt: "A figure walking down a rain-soaked street at night, lit by warm signage.",
    summary:
      "A night-shift nurse walks home through a city that never quite sleeps. The brief was silence — almost no score, no montage, no rescue cuts. We built the whole film on held frames and breath, letting the audience sit inside her exhaustion until the final shot earns its release.",
    deliverables: [
      "Offline edit",
      "Colour grade",
      "Sound design",
      "Festival DCP",
    ],
    tools: ["Premiere Pro", "DaVinci Resolve", "Pro Tools"],
    credits: [
      { role: "Director", name: "Aarav Mehta" },
      { role: "DOP", name: "Sana Qureshi" },
      { role: "Producer", name: "Terra Films" },
      { role: "Score", name: "Low Hum" },
    ],
  },
  {
    id: "ashes-and-amber",
    index: "02",
    title: "Ashes & Amber",
    client: "Aurora Records",
    category: "Music Film",
    year: "2025",
    runtime: "06:12",
    role: "Editor",
    format: "6K · 2.39:1",
    image: "/images/work-ashes.jpg",
    alt: "A silhouetted musician with a guitar in a desert at golden hour.",
    summary:
      "A long-form music film shot across three deserts in eleven days. The edit leans on the guitar as a metronome — every cut lands on a string, every wide holds one beat longer than is comfortable. Cut in five days against a live premiere deadline.",
    deliverables: ["Offline edit", "Assembly", "Online conform", "Social cutdowns"],
    tools: ["Premiere Pro", "After Effects", "Resolve"],
    credits: [
      { role: "Artist", name: "Ira Sen" },
      { role: "Director", name: "Kabir Rao" },
      { role: "Producer", name: "Aurora Records" },
      { role: "Colour", name: "Pranav Kumar" },
    ],
  },
  {
    id: "midnight-delivery",
    index: "03",
    title: "Midnight Delivery",
    client: "Helio",
    category: "Branded Short",
    year: "2025",
    runtime: "02:40",
    role: "Editor · Sound",
    format: "4K · 16:9 · Stereo",
    image: "/images/work-midnight.jpg",
    alt: "A courier rider stopped under a neon sign in rain at night.",
    summary:
      "A product film that refuses to show the product until the last eight seconds. We cut it like a thriller — jump cuts on movement, a score that never resolves — then let the brand land as the punchline. It ran as a pre-roll takeover in nine cities.",
    deliverables: ["Editorial", "Sound design", "Broadcast masters", "9 cutdowns"],
    tools: ["Premiere Pro", "Audition", "Resolve"],
    credits: [
      { role: "Director", name: "Naina Kapoor" },
      { role: "Creative", name: "Studio Halcyon" },
      { role: "Producer", name: "Helio" },
      { role: "DOP", name: "Rohit Bansal" },
    ],
  },
  {
    id: "solaris-at-40",
    index: "04",
    title: "Solaris at 40°",
    client: "Northwind",
    category: "Brand Film",
    year: "2026",
    runtime: "01:30",
    role: "Editor · Colourist",
    format: "6K · 2.39:1",
    image: "/images/work-solaris.jpg",
    alt: "A runner sprinting across cracked white salt flats under a hard sun.",
    summary:
      "Heat, dust and negative space. The campaign film was built around one unbroken piece of sound — a single breath — that we layered across thirty-four shots until the picture felt like it was breathing with the athlete.",
    deliverables: ["Editorial", "Grade", "Titles", "Vertical masters"],
    tools: ["Resolve", "Premiere Pro", "After Effects"],
    credits: [
      { role: "Director", name: "Elena Vasquez" },
      { role: "Producer", name: "Northwind Studio" },
      { role: "DOP", name: "Marcus Lin" },
      { role: "Music", name: "Field Theory" },
    ],
  },
  {
    id: "frequency",
    index: "05",
    title: "Frequency",
    client: "Monsoon",
    category: "Music Video",
    year: "2024",
    runtime: "03:48",
    role: "Editor",
    format: "4K · 4:3 · Mono",
    image: "/images/work-frequency.jpg",
    alt: "A singer silhouetted against a single hard strobe in a smoke-filled studio.",
    summary:
      "Shot in a single black room with one strobe. The rhythm of the cutting is the visual effect — 4:3 frame, mono grade, and a strobe pattern that accelerates until the final chorus breaks into a single held breath of darkness.",
    deliverables: ["Offline edit", "VFX cleanup", "Grade", "Shorts"],
    tools: ["Premiere Pro", "After Effects", "Resolve"],
    credits: [
      { role: "Artist", name: "Vera Kade" },
      { role: "Director", name: "Kabir Rao" },
      { role: "Producer", name: "Monsoon" },
      { role: "Colour", name: "Pranav Kumar" },
    ],
  },
];
