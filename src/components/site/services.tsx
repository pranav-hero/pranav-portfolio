import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { services, servicesSection, tools } from "@/constants";

export function Services() {
  return (
    <section id="services" className="relative border-b border-border">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-20 md:px-8 md:py-28 lg:px-12">
        <Reveal>
          <SectionHeading heading={servicesSection.heading} />
        </Reveal>

        <ul className="mt-4 border-t border-border">
          {services.map((service, index) => (
            <Reveal as="li" key={service.index} delay={index * 40}>
              <div className="group relative border-b border-border px-1 py-7 transition-colors duration-300 hover:bg-card/70 md:px-4">
                <span
                  aria-hidden
                  className="absolute top-0 left-0 h-full w-px origin-top scale-y-0 bg-primary transition-transform duration-500 group-hover:scale-y-100"
                />
                <div className="grid items-start gap-4 md:grid-cols-12 md:gap-8">
                  <span className="label-mono text-muted-foreground transition-colors duration-300 group-hover:text-primary md:col-span-1">
                    {service.index}
                  </span>
                  <h3 className="text-xl font-medium tracking-[-0.025em] md:col-span-4 md:text-2xl">
                    {service.title}
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:col-span-4">
                    {service.description}
                  </p>
                  <ul className="flex flex-wrap gap-2 md:col-span-3 md:justify-end">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="label-mono border border-border px-2 py-1.5 text-[10px] text-muted-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border border-border px-4 py-4">
          <span className="label-mono text-primary">
            {servicesSection.toolkitLabel}
          </span>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {tools.map((tool, index) => (
              <li
                key={tool}
                className="flex items-baseline gap-5 text-[12px] tracking-[0.02em] text-muted-foreground"
              >
                {tool}
                {index < tools.length - 1 ? (
                  <span aria-hidden className="text-border">
                    /
                  </span>
                ) : null}
              </li>
            ))}
          </ul>
          <span className="label-mono ml-auto hidden text-[10px] text-muted-foreground lg:block">
            {servicesSection.handoverNote}
          </span>
        </Reveal>
      </div>
    </section>
  );
}
