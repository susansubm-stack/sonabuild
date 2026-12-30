import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageAnswers } from "@/components/page-answers";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { FactorySection } from "@/components/factory-section";
import { SignatureStoneGallery } from "@/components/signature-stone-gallery";
import {
  MansionApplicationsGallery,
  QuartziteGallery,
} from "@/components/stone-galleries";
import { buttonVariants } from "@/components/ui/button";
import { company, condensedCopy, seoPages, site } from "@/lib/site";
import { cn } from "@/lib/utils";

type SeoPage = (typeof seoPages)[number];

export function SeoTopicPage({ page }: { page: SeoPage }) {
  const related = seoPages.filter((item) => item.slug !== page.slug);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.title,
      description: page.description,
      provider: {
        "@type": "Organization",
        name: company.legalName,
        alternateName: [site.formalName, site.name],
        email: site.email,
        telephone: site.phoneTel,
      },
      areaServed: "Worldwide",
      serviceType: page.title,
      url: `${site.url}/${page.slug}`,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: site.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: page.title,
          item: `${site.url}/${page.slug}`,
        },
      ],
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader />
      <main className="flex-1">
        <section className="relative overflow-hidden bg-background text-foreground">
          <div className="absolute inset-0">
            <Image
              src={page.image}
              alt={page.imageAlt}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-mist from-0% via-mist/88 via-[36%] to-transparent to-[70%]" />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
            <p className="text-sm tracking-[0.18em] text-bronze uppercase">
              {site.formalName} · {site.taglineSecondary}
            </p>
            <h1 className="mt-4 max-w-xl font-[family-name:var(--font-display)] text-4xl leading-tight md:text-6xl">
              {page.h1}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/80 md:text-lg">
              {page.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/#enquiry"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-11 bg-primary px-6 text-primary-foreground hover:bg-primary/90",
                )}
              >
                Request material proposal
              </Link>
              <Link
                href="/#materials"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "h-11 border-foreground/25 bg-background/70 px-6 text-foreground hover:bg-background",
                )}
              >
                Compare stone types
              </Link>
            </div>
          </div>
        </section>

        {page.slug !== "factory" ? (
          <section className="py-16 md:py-24">
            <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1.1fr_0.9fr] md:px-8">
              <div>
                <h2 className="text-3xl md:text-4xl">Included</h2>
                <ul className="mt-8 space-y-4">
                  {page.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-bronze" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-8 text-muted-foreground">
                  Send drawings or photos. We reply with stone options for the
                  house.
                </p>
              </div>
              <aside className="border border-border/80 bg-mist/60 p-6 md:p-8">
                <p className="text-sm tracking-[0.14em] text-bronze uppercase">
                  Other rooms
                </p>
                <ul className="mt-5 space-y-3">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/${item.slug}`}
                        className="text-lg transition-colors hover:text-bronze"
                      >
                        {item.title} →
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/#enquiry"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "mt-8 h-11 w-full px-6",
                  )}
                >
                  Get a quote
                </Link>
              </aside>
            </div>
          </section>
        ) : null}

        {page.slug === "quartzite-slabs" ? <QuartziteGallery /> : null}
        {page.slug === "signature-stone" ? <SignatureStoneGallery /> : null}
        {page.slug === "luxury-estate-stone" ? (
          <MansionApplicationsGallery />
        ) : null}
        {page.slug === "factory" ? <FactorySection /> : null}
        {page.slug === "marble-granite-quartz" ? (
          <PageAnswers
            items={[
              {
                question: condensedCopy.stoneCutsQuestion,
                answer: condensedCopy.stoneCutsAnswer,
              },
              {
                question: condensedCopy.stonePhotosQuestion,
                answer: condensedCopy.stonePhotosAnswer,
              },
              {
                question: condensedCopy.stoneProjectQuestion,
                answer: condensedCopy.stoneProjectAnswer,
                href: "/#recent-project",
              },
            ]}
          />
        ) : null}
        {page.slug === "courtyard-patio-stone" ? (
          <PageAnswers
            items={[
              {
                question: condensedCopy.stoneChoicesQuestion,
                answer: "Marble, granite, quartz, and quartzite.",
              },
              {
                question: condensedCopy.stoneCutsQuestion,
                answer: condensedCopy.stoneCutsAnswer,
              },
              {
                question: condensedCopy.stonePhotosQuestion,
                answer: condensedCopy.stonePhotosAnswer,
              },
              {
                question: condensedCopy.stoneProjectQuestion,
                answer: condensedCopy.stoneProjectAnswer,
                href: "/#recent-project",
              },
            ]}
          />
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
