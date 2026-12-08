import { About } from "@/components/site/about";
import { Contact } from "@/components/site/contact";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { Metrics } from "@/components/site/metrics";
import { Process } from "@/components/site/process";
import { Services } from "@/components/site/services";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { Testimonials } from "@/components/site/testimonials";
import { Work } from "@/components/site/work";
import { clientStrip, clients } from "@/constants";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />

        <section
          aria-label={clientStrip.label}
          className="border-b border-border"
        >
          <div className="mx-auto flex w-full max-w-[1600px] items-center gap-6 px-5 py-4 md:px-8 lg:px-12">
            <span className="label-mono shrink-0 text-muted-foreground">
              {clientStrip.label}
            </span>
            <span aria-hidden className="h-3 w-px shrink-0 bg-border" />
            <Marquee
              items={clients}
              duration={38}
              className="min-w-0 flex-1"
              itemClassName="label-mono text-[10px] text-muted-foreground"
            />
          </div>
        </section>

        <Work />
        <Metrics />
        <Services />
        <Process />
        <About />
        <Testimonials />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
