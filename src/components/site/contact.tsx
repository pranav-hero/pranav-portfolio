"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Reveal } from "@/components/site/reveal";
import { HeadingLines } from "@/components/site/section-heading";
import { contactSection, site } from "@/constants";

const { cta, meta } = contactSection;

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: site.timeZone,
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    };

    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-b border-border bg-surface"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-52 left-1/2 h-[420px] w-[900px] -translate-x-1/2 bg-primary/10 blur-[130px]"
      />
      <div
        aria-hidden
        className="grid-lines pointer-events-none absolute inset-0 opacity-40"
      />

      <div className="relative mx-auto w-full max-w-[1600px] px-5 py-20 md:px-8 md:py-28 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="label-mono flex flex-wrap items-center gap-3 text-muted-foreground">
                <span className="text-primary">{contactSection.index}</span>
                <span aria-hidden className="h-px w-8 bg-border" />
                {contactSection.label}
                <span aria-hidden className="h-px w-8 bg-border" />
                <span className="flex items-center gap-2 text-foreground">
                  <span
                    aria-hidden
                    className="size-1.5 bg-primary motion-safe:animate-[blink_2.6s_steps(1,end)_infinite]"
                  />
                  {site.availability}
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-8 text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.86] font-semibold tracking-[-0.05em] uppercase">
                <HeadingLines
                  lines={contactSection.headline.lines}
                  italicClassName="font-display font-normal tracking-[-0.02em] italic normal-case"
                />
              </h2>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
                {contactSection.intro}
              </p>
            </Reveal>

            <Reveal delay={180} className="mt-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-baseline gap-3 text-xl tracking-[-0.02em] sm:text-2xl"
                >
                  <span className="border-b border-border pb-1 transition-colors group-hover:border-primary group-hover:text-primary">
                    {site.email}
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="size-4 shrink-0 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>

                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label={cta.copyAriaLabel}
                  className="inline-flex h-11 w-fit cursor-pointer items-center gap-2 border border-border px-4 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 hover:border-primary hover:text-primary"
                >
                  {copied ? (
                    <Check aria-hidden className="size-3.5 text-primary" />
                  ) : (
                    <Copy aria-hidden className="size-3.5" />
                  )}
                  {copied ? cta.copied : cta.copyEmail}
                </button>
              </div>
              <span aria-live="polite" className="sr-only">
                {copied ? cta.copiedAnnouncement : ""}
              </span>
            </Reveal>

            <Reveal delay={220} className="mt-12 flex flex-wrap gap-2">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group label-mono inline-flex h-11 items-center gap-2 border border-border px-3 text-muted-foreground transition-colors duration-300 hover:border-foreground hover:text-foreground"
                >
                  {social.label}
                  <ArrowUpRight
                    aria-hidden
                    className="size-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              ))}
            </Reveal>
          </div>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="border border-border bg-card/60">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <span className="label-mono text-foreground">
                  {contactSection.briefTitle}
                </span>
                <span className="label-mono text-[10px] text-muted-foreground">
                  {contactSection.briefCountLabel}
                </span>
              </div>

              <ol className="divide-y divide-border">
                {contactSection.brief.map((item, index) => (
                  <li key={item} className="flex gap-4 px-4 py-4">
                    <span className="label-mono shrink-0 text-[10px] text-primary">
                      0{index + 1}
                    </span>
                    <p className="text-[13px] leading-relaxed text-muted-foreground">
                      {item}
                    </p>
                  </li>
                ))}
              </ol>

              <dl className="grid grid-cols-2 border-t border-border">
                <div className="border-r border-border px-4 py-4">
                  <dt className="label-mono text-[10px] text-muted-foreground">
                    {meta.responseLabel}
                  </dt>
                  <dd className="mt-2 text-sm">{meta.responseValue}</dd>
                </div>
                <div className="px-4 py-4">
                  <dt className="label-mono text-[10px] text-muted-foreground">
                    {meta.localTimeLabel}
                  </dt>
                  <dd className="mt-2 flex items-baseline gap-2 text-sm">
                    <span className="font-mono tabular-nums">
                      {time ?? "--:--"}
                    </span>
                    <span className="label-mono text-[9px] text-muted-foreground">
                      {site.timeZoneLabel}
                    </span>
                  </dd>
                </div>
              </dl>

              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(cta.emailSubject)}`}
                className="group flex h-14 items-center justify-between border-t border-border bg-primary px-4 text-[11px] font-semibold tracking-[0.18em] text-primary-foreground uppercase transition-colors duration-300 hover:bg-foreground hover:text-background"
              >
                {cta.emailCta}
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>

            <p className="label-mono mt-4 text-[10px] leading-relaxed text-muted-foreground">
              {contactSection.note}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
