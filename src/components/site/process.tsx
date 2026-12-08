import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { processSection, processSteps } from "@/constants";

export function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden border-b border-border bg-surface"
    >
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-40"
      />
      <div className="relative mx-auto w-full max-w-[1600px] px-5 py-20 md:px-8 md:py-28 lg:px-12">
        <Reveal>
          <SectionHeading heading={processSection.heading} />
        </Reveal>

        <ol className="mt-10 grid border-t border-border md:grid-cols-4">
          {processSteps.map((step, index) => (
            <Reveal
              as="li"
              key={step.index}
              delay={index * 70}
              className="group relative border-b border-border px-1 py-7 transition-colors duration-300 hover:bg-card/60 md:border-r md:border-b-0 md:px-6 md:py-8 md:last:border-r-0"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute right-3 bottom-2 font-display text-[5rem] leading-none italic text-foreground/5 select-none md:text-[6rem]"
              >
                {step.index}
              </span>

              <div className="relative flex items-center justify-between gap-3">
                <span className="label-mono text-primary">{step.index}</span>
                <span className="label-mono text-[10px] text-muted-foreground">
                  {step.schedule}
                </span>
              </div>

              <h3 className="relative mt-12 text-xl font-medium tracking-[-0.025em] md:mt-16">
                {step.title}
              </h3>
              <p className="relative mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-8 flex flex-col gap-3 border border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            {processSection.footnote}
          </p>
          <a
            href={processSection.cta.href}
            className="label-mono shrink-0 text-foreground underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary"
          >
            {processSection.cta.label}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
