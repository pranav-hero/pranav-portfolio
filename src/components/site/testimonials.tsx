import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { testimonials, testimonialsSection } from "@/constants";

export function Testimonials() {
  return (
    <section
      aria-label={testimonialsSection.ariaLabel}
      className="relative border-b border-border"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 py-20 md:px-8 md:py-28 lg:px-12">
        <Reveal>
          <SectionHeading heading={testimonialsSection.heading} />
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3 md:gap-8">
          {testimonials.map((item, index) => (
            <Reveal
              as="figure"
              key={item.name}
              delay={index * 80}
              className="group flex flex-col justify-between border border-border p-6 transition-colors duration-300 hover:border-foreground/25 hover:bg-card md:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl leading-none text-primary/70">
                    &ldquo;
                  </span>
                  <span className="label-mono text-[10px] text-muted-foreground">
                    0{index + 1}
                  </span>
                </div>
                <blockquote className="mt-4 font-display text-lg leading-[1.45] italic md:text-xl">
                  {item.quote}
                </blockquote>
              </div>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-border pt-5">
                <span
                  aria-hidden
                  className="grid size-8 shrink-0 place-items-center bg-secondary font-mono text-[10px] text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground"
                >
                  {item.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
                <span className="min-w-0">
                  <span className="block text-[13px] font-medium">
                    {item.name}
                  </span>
                  <span className="label-mono mt-1 block text-[10px] text-muted-foreground">
                    {item.role}
                  </span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
