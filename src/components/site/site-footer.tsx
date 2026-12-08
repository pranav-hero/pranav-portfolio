import { ArrowUp } from "lucide-react";
import { chrome, footer, projects, site } from "@/constants";

export function SiteFooter() {
  return (
    <footer className="relative">
      <div className="mx-auto w-full max-w-[1600px] px-5 pt-16 pb-8 md:px-8 lg:px-12">
        <div className="flex flex-col gap-10 border-b border-border pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="label-mono text-primary">
              {site.name} — {site.role}
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-4 block text-[clamp(2rem,6vw,4.25rem)] leading-[0.9] font-semibold tracking-[-0.045em] uppercase transition-colors duration-300 hover:text-primary"
            >
              {footer.heading}
            </a>
          </div>

          <a
            href="#top"
            className="group label-mono inline-flex w-fit items-center gap-2 border border-border px-3 py-2.5 text-muted-foreground transition-colors duration-300 hover:border-foreground hover:text-foreground"
          >
            {footer.backToTop}
            <ArrowUp
              aria-hidden
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        <div className="grid gap-8 py-10 sm:grid-cols-2 md:grid-cols-4">
          <nav aria-label={chrome.footerNav} className="space-y-4">
            <h2 className="label-mono text-muted-foreground">
              {footer.columns.navigate}
            </h2>
            <ul className="space-y-2.5">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-[13px] text-foreground/80 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4">
            <h2 className="label-mono text-muted-foreground">
              {footer.columns.elsewhere}
            </h2>
            <ul className="space-y-2.5">
              {site.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[13px] text-foreground/80 transition-colors hover:text-primary"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="label-mono text-muted-foreground">
              {footer.columns.work}
            </h2>
            <ul className="space-y-2.5">
              {projects.map((project) => (
                <li key={project.id}>
                  <a
                    href="#work"
                    className="text-[13px] text-foreground/80 transition-colors hover:text-primary"
                  >
                    {project.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="label-mono text-muted-foreground">
              {footer.columns.studio}
            </h2>
            <address className="text-[13px] leading-relaxed text-foreground/80 not-italic">
              {site.location}
              <br />
              {site.timeZoneLabel}
              <br />
              <a
                href={`mailto:${site.email}`}
                className="mt-3 inline-block border-b border-border pb-0.5 transition-colors hover:border-primary hover:text-primary"
              >
                {site.email}
              </a>
            </address>
            <p className="label-mono text-[10px] text-primary">
              {site.availability}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label-mono text-[10px] text-muted-foreground">
            &copy; {footer.copyrightYear} {site.name}. {footer.rights}
          </p>
          <p className="label-mono text-[10px] text-muted-foreground">
            {site.tagline} — {site.locationShort}
          </p>
        </div>

        <div aria-hidden className="mt-10 select-none overflow-hidden">
          <p className="display text-outline text-[clamp(3.25rem,14vw,13rem)] leading-[0.78] whitespace-nowrap opacity-70">
            {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
