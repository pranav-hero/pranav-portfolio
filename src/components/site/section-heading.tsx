import type { HeadingLine, SectionHeadingData } from "@/constants";
import { cn } from "@/lib/utils";

export function HeadingLines({
  lines,
  className,
  italicClassName,
}: {
  lines: readonly HeadingLine[];
  className?: string;
  italicClassName?: string;
}) {
  return (
    <>
      {lines.map((line) => (
        <span
          key={line.text}
          className={cn(
            "block",
            line.variant === "outline" && "text-outline",
            line.variant === "italic" &&
              (italicClassName ??
                "font-display font-normal tracking-[-0.02em] italic"),
            className,
          )}
        >
          {line.text}
        </span>
      ))}
    </>
  );
}

export function SectionHeading({ heading }: { heading: SectionHeadingData }) {
  return (
    <div className="grid gap-8 border-b border-border pb-8 md:grid-cols-12 md:items-end md:gap-10">
      <div className="md:col-span-7">
        <div className="label-mono flex items-center gap-3 text-muted-foreground">
          <span className="text-primary">{heading.index}</span>
          <span aria-hidden className="h-px w-8 bg-border" />
          {heading.label}
        </div>
        <h2 className="mt-6 text-[clamp(2rem,4.6vw,3.9rem)] leading-[0.94] font-semibold tracking-[-0.04em]">
          <HeadingLines lines={heading.lines} />
        </h2>
      </div>
      <div className="md:col-span-5 md:pl-6">
        {heading.description ? (
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {heading.description}
          </p>
        ) : null}
        {heading.meta ? (
          <p className="label-mono mt-4 text-foreground">{heading.meta}</p>
        ) : null}
      </div>
    </div>
  );
}
