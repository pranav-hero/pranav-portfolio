import type { SectionHeadingData } from "./types";

export const testimonialsSection = {
  heading: {
    index: "05",
    label: "Word of mouth",
    lines: [
      { text: "What directors say" },
      { text: "when the film is locked.", variant: "outline" },
    ],
    description:
      "Notes from the people in the room for the final screening. Unedited, because that would be ironic.",
  } satisfies SectionHeadingData,
  ariaLabel: "Testimonials",
} as const;

export const testimonials = [
  {
    quote:
      "Pranav cut a version of the film I didn't know was in there. He protected the quiet moments nobody else had the nerve to leave alone.",
    name: "Aarav Mehta",
    role: "Director, Terra Films",
  },
  {
    quote:
      "Eighteen deliverables, three territories, one week. He delivered early, and every cutdown felt like it had been designed rather than cropped.",
    name: "Naina Kapoor",
    role: "Executive Producer, Helio",
  },
  {
    quote:
      "The edit made the song sound better. That's the only note I have, and I've been trying to find a second one for a year.",
    name: "Ira Sen",
    role: "Artist, Aurora Records",
  },
] as const;
