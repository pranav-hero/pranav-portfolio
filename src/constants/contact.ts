export const contactSection = {
  index: "06",
  label: "Contact",
  headline: {
    lines: [
      { text: "Let's make" },
      { text: "the cut.", variant: "italic" },
    ],
  },
  intro:
    "Tell me what you're shooting and when it needs to land. If the project is a fit, you'll have a schedule and a quote in your inbox within one business day.",
  briefTitle: "Project brief — what to send",
  briefCountLabel: "04 items",
  brief: [
    "What you're making — format, runtime, audience.",
    "Rushes, references and any existing cut.",
    "The deadline, and the one before it.",
    "Who approves, and how many rounds that usually takes.",
  ],
  meta: {
    responseLabel: "Response time",
    responseValue: "1 business day",
    localTimeLabel: "Local time",
  },
  cta: {
    copyEmail: "Copy email",
    copied: "Copied",
    copyAriaLabel: "Copy email address to clipboard",
    copiedAnnouncement: "Email address copied to clipboard.",
    emailSubject: "Project enquiry — Pranav Kumar",
    emailCta: "Email Pranav",
  },
  note:
    "Working with directors, agencies and artists across India, the UK and the US — remotely, or in the room.",
} as const;
