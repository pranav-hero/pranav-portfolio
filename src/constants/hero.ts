/**
 * Hero section: headline, positioning copy, calls to action and the specimen
 * frame that anchors the right column.
 */
export const hero = {
  srHeadline: "Pranav Kumar, video editor.",
  discipline: "Editor / Post-Production",
  quote:
    "I cut for the feeling first — then I fix the frame count.",
  intro:
    "Video editor and post-production partner for filmmakers, brands and artists. Nine years spent turning raw footage into work people actually finish watching.",
  credentials: ["Est. 2017", "Mumbai / Remote", "240+ cuts"],
  ctas: {
    primary: { label: "Selected work", href: "#work" },
    secondary: { label: "Start a project", href: "#contact" },
  },
  scrollLabel: "Scroll",
  showreel: {
    label: "Showreel 2026",
    runtime: "Running time 1:48",
  },
  frame: {
    projectLabel: "Night Shift",
    frameLabel: "Frame 0142 / 24 fps",
    sceneLabel: "Scene 04 / Take 2",
    ratio: "2.39:1",
    timecode: "00:01:24:08",
    runtime: "14:20",
    caption: "Colour-graded on a calibrated 4K reference",
    badge: "Short film",
    alt: "A figure in a long coat walks down a rain-soaked street at night, lit by warm signage — a frame from the short film Night Shift.",
  },
  craft: [
    "Narrative Editing",
    "Brand Films",
    "Music Videos",
    "Colour",
    "Sound",
    "Motion",
  ],
} as const;
