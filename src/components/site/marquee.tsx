import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: readonly string[];
  /** Seconds for one full pass. */
  duration?: number;
  className?: string;
  itemClassName?: string;
  separator?: "dot" | "slash";
};

export function Marquee({
  items,
  duration = 45,
  className,
  itemClassName,
  separator = "dot",
}: MarqueeProps) {
  return (
    <div className={cn("marquee relative flex overflow-hidden", className)}>
      <div
        className="marquee-track"
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
          >
            {items.map((item) => (
              <span
                key={`${copy}-${item}`}
                className={cn(
                  "flex shrink-0 items-center gap-8 px-8 whitespace-nowrap",
                  itemClassName,
                )}
              >
                {item}
                <span
                  aria-hidden
                  className={cn(
                    "shrink-0 bg-primary",
                    separator === "dot" ? "size-1.5" : "h-4 w-px",
                  )}
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
