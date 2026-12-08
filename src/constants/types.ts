/**
 * Shared shapes for the content layer.
 *
 * Everything the site renders — copy, credits, metrics, labels — is authored in
 * `src/constants`. Components only decide presentation.
 */

/** A single line of a section headline. */
export type HeadingLine = {
  text: string;
  /** How the line is drawn. Defaults to `plain`. */
  variant?: "plain" | "outline" | "italic";
};

/** Headline block shared by every top-level section. */
export type SectionHeadingData = {
  index: string;
  label: string;
  lines: HeadingLine[];
  description?: string;
  meta?: string;
};

/** A credited collaborator on a project. */
export type Credit = {
  role: string;
  name: string;
};

/** A portfolio case study. */
export type Project = {
  id: string;
  index: string;
  title: string;
  client: string;
  category: string;
  year: string;
  runtime: string;
  role: string;
  format: string;
  image: string;
  alt: string;
  summary: string;
  deliverables: string[];
  tools: string[];
  credits: Credit[];
  /** Optional link to the finished film. Hidden until supplied. */
  watchUrl?: string;
  /** Optional short label for the watch link, e.g. "Vimeo". */
  watchLabel?: string;
};
