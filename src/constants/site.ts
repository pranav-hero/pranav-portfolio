export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

/**
 * Core identity, contact details, navigation and SEO metadata.
 *
 * Replace the placeholder email, social URLs and domain before launch —
 * see `data.md` for the full checklist.
 */
export const site = {
  name: "Pranav Kumar",
  firstName: "Pranav",
  lastName: "Kumar",
  initials: "PK",
  role: "Video Editor",
  roleLong: "Editor / Post-Production",
  roleShort: "Editor / Post",
  email: "hello@pranavkumar.studio",
  location: "Mumbai, India",
  locationShort: "Mumbai, IN",
  timeZone: "Asia/Kolkata",
  timeZoneLabel: "IST · GMT+5:30",
  availability: "Booking projects from Feb 2027",
  availabilityShort: "Available — Feb 2027",
  established: "2017",
  tagline: "Cut. Graded. Shipped.",
  primaryCta: { label: "Start a project", href: "#contact" },
  nav: [
    { label: "Work", href: "#work" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],
  socials: [
    { label: "Vimeo", href: "https://vimeo.com/pranavkumar" },
    { label: "Instagram", href: "https://instagram.com/pranavkumar" },
    { label: "YouTube", href: "https://youtube.com/@pranavkumar" },
    { label: "LinkedIn", href: "https://linkedin.com/in/pranavkumar" },
  ] satisfies SocialLink[],
  expertise: [
    "Video Editing",
    "Narrative Structure",
    "Colour Grading",
    "Sound Design",
    "Motion Graphics",
  ],
  seo: {
    domain: "https://pranavkumar.studio",
    title: "Pranav Kumar — Video Editor & Post-Production Artist",
    description:
      "Pranav Kumar is a video editor crafting short films, brand films and music videos — story-first cuts, precision pacing, colour and sound finished in-house.",
    keywords: [
      "video editor",
      "film editor",
      "post production",
      "short film editing",
      "brand film",
      "music video editor",
      "colour grading",
      "DaVinci Resolve",
      "Pranav Kumar",
    ],
    locale: "en_IN",
    category: "portfolio",
    ogImage: {
      url: "/images/hero-street.jpg",
      width: 1392,
      height: 752,
      alt: "A frame from Night Shift, edited by Pranav Kumar.",
    },
    portrait: "/images/portrait.jpg",
  },
} as const;

/** Accessible labels for site-wide navigation chrome. */
export const chrome = {
  skipToContent: "Skip to content",
  backToTop: "Back to top",
  primaryNav: "Primary",
  mobileNav: "Mobile",
  footerNav: "Footer",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  brandHome: "Pranav Kumar — back to top",
} as const;
