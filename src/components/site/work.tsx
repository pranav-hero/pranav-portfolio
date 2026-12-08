"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Play,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Reveal } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { projects, workSection, type Project } from "@/constants";
import { cn } from "@/lib/utils";

const ALL = "all";

export function Work() {
  const [category, setCategory] = useState<string>(ALL);
  const [openId, setOpenId] = useState<string | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(projects.map((project) => project.category))),
    [],
  );

  const visible = useMemo(
    () =>
      category === ALL
        ? projects
        : projects.filter((project) => project.category === category),
    [category],
  );

  const activeIndex = projects.findIndex((project) => project.id === openId);
  const active = activeIndex >= 0 ? projects[activeIndex] : null;
  const [feature, ...rest] = visible;

  const step = (delta: number) => {
    if (activeIndex < 0) return;
    const next =
      (activeIndex + delta + projects.length) % projects.length;
    setOpenId(projects[next].id);
  };

  return (
    <section id="work" className="relative border-b border-border">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-20 md:px-8 md:py-28 lg:px-12">
        <Reveal>
          <SectionHeading heading={workSection.heading} />
        </Reveal>

        <Reveal delay={40}>
          <div
            role="group"
            aria-label={workSection.filterLabel}
            className="mt-8 flex flex-wrap items-center gap-2"
          >
            <span className="label-mono mr-2 text-[10px] text-muted-foreground">
              {workSection.filterLabel}
            </span>
            <FilterButton
              active={category === ALL}
              onClick={() => setCategory(ALL)}
              label={workSection.filterAll}
              count={projects.length}
            />
            {categories.map((item) => (
              <FilterButton
                key={item}
                active={category === item}
                onClick={() => setCategory(item)}
                label={item}
                count={
                  projects.filter((project) => project.category === item)
                    .length
                }
              />
            ))}
          </div>
        </Reveal>

        {feature ? (
          <Reveal
            key={`${category}-${feature.id}`}
            className="mt-8 md:mt-10"
            delay={60}
          >
            <ProjectCard
              project={feature}
              feature
              onOpen={() => setOpenId(feature.id)}
            />
          </Reveal>
        ) : null}

        {rest.length > 0 ? (
          <div className="mt-6 grid gap-6 md:mt-8 md:grid-cols-2">
            {rest.map((project, index) => (
              <Reveal key={`${category}-${project.id}`} delay={index * 70}>
                <ProjectCard
                  project={project}
                  onOpen={() => setOpenId(project.id)}
                />
              </Reveal>
            ))}
          </div>
        ) : null}

        <p className="label-mono mt-8 text-[10px] text-muted-foreground">
          {workSection.archiveNote}
        </p>
      </div>

      <Dialog
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setOpenId(null);
        }}
      >
        <DialogContent
          showCloseButton={false}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") {
              event.preventDefault();
              step(-1);
            }
            if (event.key === "ArrowRight") {
              event.preventDefault();
              step(1);
            }
          }}
          className="max-h-[92svh] w-full max-w-[calc(100%-1.5rem)] overflow-hidden border border-border bg-popover p-0 sm:max-w-4xl"
        >
          {active ? (
            <ProjectDetails
              key={active.id}
              project={active}
              onStep={step}
              onClose={() => setOpenId(null)}
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function FilterButton({
  active,
  onClick,
  label,
  count,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  count: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "label-mono inline-flex h-11 cursor-pointer items-center gap-2 border px-3 transition-colors duration-300",
        active
          ? "border-foreground bg-foreground text-background"
          : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
      )}
    >
      {label}
      <span
        className={cn(
          "text-[9px] tabular-nums",
          active ? "text-background/60" : "text-muted-foreground/60",
        )}
      >
        {String(count).padStart(2, "0")}
      </span>
    </button>
  );
}

function ProjectCard({
  project,
  onOpen,
  feature = false,
}: {
  project: Project;
  onOpen: () => void;
  feature?: boolean;
}) {
  return (
    <article className="group relative">
      <div
        className={cn(
          "card-media relative overflow-hidden border border-border bg-card",
          feature ? "aspect-16/11 md:aspect-21/9" : "aspect-16/10",
        )}
      >
        <Image
          src={project.image}
          alt={project.alt}
          fill
          sizes={
            feature
              ? "(max-width: 768px) 100vw, 92vw"
              : "(max-width: 768px) 100vw, 46vw"
          }
          className="object-cover brightness-[0.92] grayscale-[0.18] group-hover:brightness-100 group-hover:grayscale-0"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-linear-to-t from-background/85 via-background/5 to-background/20"
        />

        <span className="label-mono absolute top-0 left-0 bg-background/85 px-2.5 py-1.5 text-[10px] backdrop-blur-sm">
          {workSection.projectCodePrefix}
          {project.index}
        </span>

        <span className="label-mono absolute top-0 right-0 bg-background/85 px-2.5 py-1.5 text-[10px] text-muted-foreground backdrop-blur-sm">
          {project.category}
        </span>

        {feature ? (
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-5 md:p-8">
            <div>
              <p className="label-mono text-primary">{project.client}</p>
              <p className="mt-2 max-w-lg text-2xl leading-tight font-medium tracking-[-0.03em] md:text-4xl">
                {project.title}
              </p>
            </div>
            <span className="label-mono hidden shrink-0 items-center gap-2 border border-white/25 bg-background/40 px-3 py-2 backdrop-blur-sm transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground sm:flex">
              {workSection.cardCtaFeature}
              <ArrowUpRight aria-hidden className="size-3.5" />
            </span>
          </div>
        ) : (
          <div className="absolute inset-0 flex items-end justify-end p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
            <span className="label-mono flex items-center gap-2 border border-white/25 bg-background/50 px-3 py-2 backdrop-blur-sm">
              {workSection.cardCta}
              <ArrowUpRight aria-hidden className="size-3.5" />
            </span>
          </div>
        )}
      </div>

      <div
        className={cn(
          "flex items-start justify-between gap-4 border-x border-b border-border px-4 py-4 transition-colors duration-300 group-hover:bg-card",
          feature && "md:px-6 md:py-5",
        )}
      >
        <div className="min-w-0">
          <div className="flex items-baseline gap-3">
            <span className="label-mono text-primary">{project.index}</span>
            <h3
              className={cn(
                "truncate font-medium tracking-[-0.02em]",
                feature ? "text-xl md:text-2xl" : "text-lg md:text-xl",
              )}
            >
              {project.title}
            </h3>
          </div>
          <p className="label-mono mt-2 truncate text-[10px] text-muted-foreground">
            {project.client} — {project.role}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <span className="font-mono text-[11px] tracking-[0.1em] text-foreground">
            {project.runtime}
          </span>
          <span className="label-mono text-[10px] text-muted-foreground">
            {project.year}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onOpen}
        aria-haspopup="dialog"
        className="absolute inset-0 z-10 cursor-pointer outline-offset-4"
      >
        <span className="sr-only">
          {workSection.cardAriaLabel} {project.title}
        </span>
      </button>
    </article>
  );
}

function ProjectDetails({
  project,
  onStep,
  onClose,
}: {
  project: Project;
  onStep: (delta: number) => void;
  onClose: () => void;
}) {
  const index = projects.findIndex((item) => item.id === project.id);
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <div className="relative flex max-h-[92svh] flex-col">
      <DialogClose
        render={
          <button
            type="button"
            aria-label={workSection.dialog.close}
            className="absolute top-3 right-3 z-20 grid size-11 cursor-pointer place-items-center border border-white/25 bg-background/70 text-foreground backdrop-blur-sm transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
          />
        }
      >
        <X aria-hidden className="size-4" />
      </DialogClose>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="relative aspect-16/9 border-b border-border">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-t from-popover via-transparent to-popover/30"
          />

          <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-5 md:p-7">
            <div>
              <p className="label-mono text-primary">
                {project.client} / {project.year}
              </p>
              <DialogTitle className="mt-2 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
                {project.title}
              </DialogTitle>
            </div>
            <span className="label-mono border border-border bg-background/60 px-2.5 py-1.5 text-[10px] backdrop-blur-sm">
              {project.category} / {project.runtime}
            </span>
          </div>
        </div>

        <div className="p-5 md:p-7">
          <DialogDescription className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </DialogDescription>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-6 md:grid-cols-4">
            {[
              {
                term: workSection.dialog.details.client,
                value: project.client,
              },
              {
                term: workSection.dialog.details.role,
                value: project.role,
              },
              {
                term: workSection.dialog.details.format,
                value: project.format,
              },
              {
                term: workSection.dialog.details.runtime,
                value: project.runtime,
              },
            ].map((item) => (
              <div key={item.term}>
                <dt className="label-mono text-[10px] text-muted-foreground">
                  {item.term}
                </dt>
                <dd className="mt-2 text-sm leading-snug text-foreground">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="label-mono text-muted-foreground">
                {workSection.dialog.delivered}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm">
                    <span
                      aria-hidden
                      className="mt-1.5 size-1.5 shrink-0 bg-primary"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="label-mono text-muted-foreground">
                {workSection.dialog.credits}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {project.credits.map((credit) => (
                  <li
                    key={`${credit.role}-${credit.name}`}
                    className="flex items-baseline justify-between gap-4 border-b border-border pb-2.5 text-sm last:border-b-0"
                  >
                    <span className="text-muted-foreground">{credit.role}</span>
                    <span className="text-right text-foreground">
                      {credit.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="label-mono border border-border px-2.5 py-1.5 text-[10px] text-muted-foreground"
              >
                {tool}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.watchUrl ? (
              <a
                href={project.watchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-11 items-center gap-2 border border-border px-4 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors hover:border-foreground"
              >
                <Play aria-hidden className="size-3.5 fill-current" />
                {workSection.dialog.watch}
                {project.watchLabel ? (
                  <span className="label-mono text-[9px] text-muted-foreground">
                    {project.watchLabel}
                  </span>
                ) : null}
              </a>
            ) : null}
            <a
              href="#contact"
              onClick={onClose}
              className="group inline-flex h-11 items-center gap-2 bg-primary px-4 text-[11px] font-semibold tracking-[0.16em] text-primary-foreground uppercase transition-colors hover:bg-foreground hover:text-background"
            >
              {workSection.dialog.startSimilar}
              <ArrowUpRight
                aria-hidden
                className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          <div className="mt-8 border-t border-border pt-5">
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onStep(-1)}
                aria-label={`${workSection.dialog.previous}: ${previous.title}`}
                className="group flex min-w-0 cursor-pointer items-center gap-2 text-left text-muted-foreground transition-colors hover:text-foreground"
              >
                <ArrowLeft aria-hidden className="size-4 shrink-0" />
                <span className="min-w-0">
                  <span className="label-mono block text-[9px]">
                    {workSection.dialog.previous}
                  </span>
                  <span className="mt-1 block truncate text-[13px] text-foreground">
                    {previous.title}
                  </span>
                </span>
              </button>

              <span className="label-mono shrink-0 text-[10px] tabular-nums text-muted-foreground">
                {project.index} / {String(projects.length).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => onStep(1)}
                aria-label={`${workSection.dialog.next}: ${next.title}`}
                className="group flex min-w-0 cursor-pointer items-center gap-2 text-right text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className="min-w-0">
                  <span className="label-mono block text-[9px]">
                    {workSection.dialog.next}
                  </span>
                  <span className="mt-1 block truncate text-[13px] text-foreground">
                    {next.title}
                  </span>
                </span>
                <ArrowRight aria-hidden className="size-4 shrink-0" />
              </button>
            </div>

            <p className="label-mono mt-5 text-center text-[9px] text-muted-foreground/70">
              {workSection.dialog.keyboardHint}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
