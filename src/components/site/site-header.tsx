"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { chrome, site } from "@/constants";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;

      setScrolled(y > 24);
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      let current = "";
      for (const item of site.nav) {
        const section = document.querySelector(item.href);
        if (section && section.getBoundingClientRect().top <= 160) {
          current = item.href;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-60 transition-colors duration-500",
        scrolled || menuOpen
          ? "border-b border-border bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px origin-left bg-primary/70"
        style={{ transform: `scaleX(${progress})` }}
      />

      <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between gap-6 px-5 md:h-20 md:px-8 lg:px-12">
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label={chrome.brandHome}
        >
          <span className="grid size-8 place-items-center bg-primary font-mono text-[11px] font-medium tracking-tight text-primary-foreground">
            {site.initials}
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[13px] font-semibold tracking-[-0.02em] uppercase">
              {site.name}
            </span>
            <span className="label-mono mt-1 text-[9px] text-muted-foreground">
              {site.roleShort}
            </span>
          </span>
        </a>

        <nav
          aria-label={chrome.primaryNav}
          className="hidden items-center gap-8 lg:flex"
        >
          {site.nav.map((item) => {
            const isActive = active === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "label-mono relative py-2 transition-colors duration-300",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute -top-0.5 left-1/2 size-1 -translate-x-1/2 bg-primary transition-opacity duration-300",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                />
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={site.primaryCta.href}
            className="group hidden h-11 items-center gap-2 border border-border px-4 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground md:inline-flex"
          >
            {site.primaryCta.label}
            <ArrowUpRight
              aria-hidden
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? chrome.closeMenu : chrome.openMenu}
            className="grid size-11 place-items-center border border-border text-foreground transition-colors duration-300 hover:border-primary hover:text-primary lg:hidden"
          >
            {menuOpen ? (
              <X aria-hidden className="size-4" />
            ) : (
              <Menu aria-hidden className="size-4" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-16 bottom-0 z-50 flex flex-col justify-between overflow-y-auto border-t border-border bg-background px-5 pt-8 pb-10 md:top-20 md:px-8 lg:hidden"
        >
        <nav aria-label={chrome.mobileNav} className="flex flex-col">
          {site.nav.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="group flex items-baseline justify-between border-b border-border py-5"
            >
              <span className="flex items-baseline gap-4">
                <span className="label-mono text-[10px] text-primary">
                  0{index + 1}
                </span>
                <span className="text-3xl font-semibold tracking-[-0.03em] uppercase">
                  {item.label}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
              />
            </a>
          ))}
        </nav>

          <div className="mt-10 space-y-6">
            <a
              href={`mailto:${site.email}`}
              className="block text-lg tracking-[-0.01em] underline decoration-border underline-offset-4 transition-colors hover:text-primary"
            >
              {site.email}
            </a>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="label-mono text-muted-foreground transition-colors hover:text-foreground"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
