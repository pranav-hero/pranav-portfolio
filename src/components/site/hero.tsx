import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Marquee } from "@/components/site/marquee";
import { hero, projects, site } from "@/constants";

export function Hero() {
  const { frame } = hero;
  const lastIndex = String(projects.length).padStart(2, "0");

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden border-b border-border"
    >
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 bg-primary/8 blur-[140px]"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 pt-28 pb-10 md:px-8 md:pt-36 lg:px-12 lg:pt-40">
        <div className="grid items-end gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="flex items-center gap-2">
                <span
                  aria-hidden
                  className="size-1.5 bg-primary motion-safe:animate-[blink_2.6s_steps(1,end)_infinite]"
                />
                <span className="label-mono text-foreground">
                  {site.availabilityShort}
                </span>
              </span>
              <span aria-hidden className="hidden h-3 w-px bg-border sm:block" />
              <span className="label-mono text-muted-foreground">
                {site.location}
              </span>
              <span aria-hidden className="hidden h-3 w-px bg-border sm:block" />
              <span className="label-mono text-muted-foreground">
                {hero.discipline}
              </span>
            </div>

            <h1 className="display mt-8 text-[clamp(3.4rem,13vw,11rem)] md:mt-10">
              <span className="sr-only">{hero.srHeadline}</span>
              <span aria-hidden className="rise-mask">
                <span style={{ "--delay": "80ms" } as React.CSSProperties}>
                  {site.firstName}
                </span>
              </span>
              <span aria-hidden className="rise-mask">
                <span
                  className="text-outline flex items-baseline gap-[0.06em]"
                  style={{ "--delay": "200ms" } as React.CSSProperties}
                >
                  {site.lastName}
                  <span className="mb-[0.14em] ml-[0.08em] size-[0.09em] shrink-0 bg-primary" />
                </span>
              </span>
            </h1>

            <div className="mt-10 grid gap-8 border-t border-border pt-8 sm:grid-cols-[1fr_auto] sm:items-start">
              <div className="space-y-4">
                <p className="font-display text-2xl leading-[1.25] italic sm:text-[1.75rem]">
                  &ldquo;{hero.quote}&rdquo;
                </p>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                  {hero.intro}
                </p>
              </div>
              <div className="label-mono hidden shrink-0 flex-col items-end gap-1 text-right text-muted-foreground sm:flex">
                {hero.credentials.map((credential, index) => (
                  <span
                    key={credential}
                    className={index === hero.credentials.length - 1 ? "text-foreground" : undefined}
                  >
                    {credential}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={hero.ctas.primary.href}
                className="group inline-flex h-12 items-center justify-between gap-6 bg-primary px-5 text-[11px] font-semibold tracking-[0.18em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-foreground hover:text-background sm:justify-start"
              >
                {hero.ctas.primary.label}
                <ArrowDown
                  aria-hidden
                  className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                />
              </a>
              <a
                href={hero.ctas.secondary.href}
                className="group inline-flex h-12 items-center justify-between gap-6 border border-border px-5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-300 hover:border-foreground sm:justify-start"
              >
                {hero.ctas.secondary.label}
                <ArrowUpRight
                  aria-hidden
                  className="size-3.5 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure className="border border-border bg-card">
              <div className="flex items-center justify-between gap-3 border-b border-border px-3 py-2.5">
                <span className="label-mono flex items-center gap-2 text-foreground">
                  <span aria-hidden className="size-1.5 bg-primary" />
                  {frame.projectLabel}
                </span>
                <span className="label-mono text-[9px] text-muted-foreground">
                  {frame.frameLabel}
                </span>
              </div>

              <div className="relative aspect-4/5 overflow-hidden sm:aspect-16/10 lg:aspect-4/5">
                <Image
                  src="/images/hero-street.jpg"
                  alt={frame.alt}
                  fill
                  preload
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover saturate-[0.85]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-background via-background/10 to-transparent"
                />
                <div
                  aria-hidden
                  className="absolute inset-3 border border-white/10"
                />

                <div className="absolute inset-3 flex flex-col justify-between p-3">
                  <div className="flex items-start justify-between">
                    <span className="label-mono bg-background/70 px-1.5 py-1 text-[9px] text-foreground backdrop-blur-sm">
                      {frame.sceneLabel}
                    </span>
                    <span className="label-mono text-[9px] text-white/70">
                      {frame.ratio}
                    </span>
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-white/80">
                      {frame.timecode}
                    </span>
                    <span className="label-mono text-[9px] text-white/70">
                      {frame.runtime}
                    </span>
                  </div>
                </div>
              </div>

              <figcaption className="flex items-center justify-between gap-3 border-t border-border px-3 py-2.5">
                <span className="text-[11px] text-muted-foreground">
                  {frame.caption}
                </span>
                <span className="label-mono text-[9px] text-primary">
                  {frame.badge}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-12 flex items-center justify-between gap-4 border-t border-border pt-4">
          <a
            href={hero.ctas.primary.href}
            className="label-mono group flex items-center gap-2 py-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="grid size-6 place-items-center border border-border transition-colors group-hover:border-primary group-hover:text-primary">
              <ArrowDown aria-hidden className="size-3" />
            </span>
            {hero.scrollLabel}
          </a>
          <span className="label-mono hidden text-muted-foreground sm:block">
            {hero.showreel.label} / {hero.showreel.runtime}
          </span>
          <span className="label-mono text-muted-foreground">
            01 &mdash; {lastIndex}
          </span>
        </div>
      </div>

      <div className="relative border-t border-border bg-surface">
        <Marquee
          items={hero.craft}
          duration={48}
          className="py-4"
          itemClassName="display text-[clamp(1.75rem,4.2vw,3.25rem)] text-foreground/90"
        />
      </div>
    </section>
  );
}
