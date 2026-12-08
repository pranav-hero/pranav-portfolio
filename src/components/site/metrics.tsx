import { Reveal } from "@/components/site/reveal";
import { metrics, metricsSection } from "@/constants";

export function Metrics() {
  return (
    <section
      aria-label={metricsSection.ariaLabel}
      className="relative border-b border-border bg-surface"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 md:px-8 lg:px-12">
        <dl className="grid grid-cols-2 border-l border-border md:grid-cols-4">
          {metrics.map((metric, index) => (
            <Reveal
              key={metric.label}
              delay={index * 60}
              className="group flex flex-col-reverse justify-end gap-4 border-r border-b border-border px-5 py-7 transition-colors duration-300 hover:bg-card/60 md:border-b-0 md:px-7 md:py-9"
            >
              <dt className="label-mono max-w-[9rem] text-[10px] leading-relaxed text-muted-foreground">
                {metric.label}
              </dt>
              <dd className="flex items-start gap-1.5">
                <span className="text-4xl leading-none font-semibold tracking-[-0.045em] tabular-nums transition-colors duration-300 group-hover:text-primary md:text-5xl">
                  {metric.value}
                </span>
                <span className="label-mono mt-1 text-[10px] text-primary">
                  {metric.suffix}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
