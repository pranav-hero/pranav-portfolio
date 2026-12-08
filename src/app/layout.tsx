import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { chrome, site } from "@/constants";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});

const { seo } = site;

export const metadata: Metadata = {
  metadataBase: new URL(seo.domain),
  title: {
    default: seo.title,
    template: `%s — ${site.name}`,
  },
  description: seo.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: seo.domain }],
  creator: site.name,
  keywords: [...seo.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title: seo.title,
    description: seo.description,
    url: "/",
    siteName: site.name,
    locale: seo.locale,
    images: [
      {
        url: seo.ogImage.url,
        width: seo.ogImage.width,
        height: seo.ogImage.height,
        alt: seo.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: seo.category,
};

export const viewport: Viewport = {
  themeColor: "#0a0908",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: seo.description,
  url: seo.domain,
  email: `mailto:${site.email}`,
  image: `${seo.domain}${seo.portrait}`,
  knowsAbout: [...site.expertise],
  sameAs: site.socials.map((social) => social.href),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${inter.variable} ${jetbrains.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col overflow-x-clip bg-background text-foreground">
        <a
          href="#main"
          className="sr-only z-100 focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:bg-primary focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.2em] focus:text-primary-foreground"
        >
          {chrome.skipToContent}
        </a>
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>.reveal{opacity:1!important;transform:none!important}</style>",
          }}
        />
        {children}
        <div
          aria-hidden
          className="noise pointer-events-none fixed inset-0 z-50 opacity-[0.035] mix-blend-overlay"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
