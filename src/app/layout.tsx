import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { ChatWidget } from "@/components/chat-widget";
import { JsonLd } from "@/components/json-ld";
import { company, faqs, site } from "@/lib/site";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-sans-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.formalName} | ${site.tagline}`,
    template: `%s | ${site.formalName}`,
  },
  description: site.description,
  keywords: [...site.keywords, site.name, site.formalName, site.nameZh],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${site.formalName} | ${site.tagline}`,
    description: site.description,
    type: "website",
    locale: "en",
    siteName: site.formalName,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.formalName} | ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: company.legalName,
      alternateName: [site.formalName, site.name, site.formalNameAlt, site.nameZh],
      description: site.description,
      email: site.email,
      telephone: site.phoneTel,
      url: site.url,
      areaServed: "Worldwide",
      knowsAbout: [...site.keywords],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: site.formalName,
      alternateName: site.name,
      url: site.url,
      description: site.description,
      inLanguage: "en",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];

  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${cormorant.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd data={jsonLd} />
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
