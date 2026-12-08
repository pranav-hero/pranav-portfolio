import Image from "next/image";
import { Reveal } from "@/components/site/reveal";
import { HeadingLines } from "@/components/site/section-heading";
import {
  aboutSection,
  clientStrip,
  clients,
  recognition,
  site,
} from "@/constants";

export function About() {
  return (
    <section id="about" className="relative border-b border-border">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-20 md:px-8 md:py-28 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <figure className="lg:sticky lg:top-28">
              <div className="relative aspect-4/5 overflow-hidden border border-border bg-card">
                <Image
                  src={site.seo.portrait}
                  alt={aboutSection.figure.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover grayscale-[0.35]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent"
                />
                <div
                  aria-hidden
                  className="absolute inset-3 border border-white/10"
                />
                <span className="label-mono absolute bottom-4 left-4 border border-white/20 bg-background/60 px-2 py-1.5 text-[10px] backdrop-blur-sm">
                  {aboutSection.figure.locationLabel}
                </span>
              </div>
              <figcaption className="flex items-center justify-between border-x border-b border-border px-3 py-2.5">
                <span className="label-mono text-[10px] text-muted-foreground">
                  {site.name}
                </span>
                <span className="label-mono text-[10px] text-primary">
                  {aboutSection.figure.roleLabel}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="label-mono flex items-center gap-3 text-muted-foreground">
                <span className="text-primary">{aboutSection.index}</span>
                <span aria-hidden className="h-px w-8 bg-border" />
                {aboutSection.label}
              </div>
              <h2 className="mt-6 text-[clamp(2rem,4.2vw,3.6rem)] leading-[0.95] font-semibold tracking-[-0.04em]">
                <HeadingLines lines={aboutSection.headline.lines} />
              </h2>
            </Reveal>

            <Reveal delay={80} className="mt-8 space-y-5">
              {aboutSection.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="max-w-xl text-[15px] leading-relaxed text-muted-foreground"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            <Reveal delay={140} className="mt-10 border-y border-border py-8">
              <blockquote className="font-display text-2xl leading-[1.3] italic md:text-[1.9rem]">
                &ldquo;{aboutSection.quote}&rdquo;
              </blockquote>
              <p className="mt-4 font-display text-lg italic text-primary">
                {aboutSection.signature}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-10 sm:grid-cols-2">
              <Reveal>
                <h3 className="label-mono text-muted-foreground">
                  {clientStrip.sectionLabel}
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
                  {clients.map((client) => (
                    <li
                      key={client}
                      className="text-[13px] text-foreground/85 transition-colors hover:text-primary"
                    >
                      {client}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={60}>
                <h3 className="label-mono text-muted-foreground">
                  {aboutSection.recognitionLabel}
                </h3>
                <ul className="mt-4 space-y-3">
                  {recognition.map((item) => (
                    <li
                      key={item.label}
                      className="flex gap-4 border-b border-border pb-3 text-[13px] leading-snug last:border-b-0"
                    >
                      <span className="shrink-0 font-mono text-[11px] text-primary">
                        {item.year}
                      </span>
                      <span className="text-foreground/85">{item.label}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
