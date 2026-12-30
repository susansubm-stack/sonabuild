import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageAnswers } from "@/components/page-answers";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { company, condensedCopy, site } from "@/lib/site";
import { cn } from "@/lib/utils";

type KitchenPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  bullets: readonly string[];
  keywords: readonly string[];
};

const plates = [
  {
    src: "/scenes/sona-hero-kitchen.jpg",
    alt: "Quiet limestone kitchen with a full-height stone wall and a large island",
    name: "Island and stone wall",
    note: "Honed limestone",
  },
  {
    src: "/scenes/pin-kitchen-design.jpg",
    alt: "Kitchen Design with custom cabinets and a stone island",
    name: "Custom cabinets and island",
    note: "Millwork with stone",
  },
  {
    src: "/scenes/sona-waterfall-island.jpg",
    alt: "Waterfall stone island in a light kitchen",
    name: "Waterfall island",
    note: "Mitred edge",
  },
  {
    src: "/scenes/pin-stone-island-detail.jpg",
    alt: "Luminous quartzite edge detail",
    name: "Edge and vein",
    note: "Quartzite",
  },
] as const;

export function KitchenMaterialsPage({ page }: { page: KitchenPage }) {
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
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader />
      <main className="flex-1">
        <header className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.1fr_0.9fr] md:items-end md:px-10 md:py-24">
          <div>
            <p className="text-[0.7rem] tracking-[0.28em] text-bronze uppercase">
              Materials folio · Kitchen
            </p>
            <h1 className="mt-5 max-w-xl font-[family-name:var(--font-display)] text-5xl leading-[1.05] md:text-6xl">
              {page.h1}
            </h1>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:pb-2 md:text-lg">
            {page.intro}
          </p>
        </header>

        <ol>
          {plates.map((plate, index) => (
            <li key={plate.src} className="border-t border-border/70">
              <div className="relative h-[68vh] min-h-[440px]">
                <Image
                  src={plate.src}
                  alt={plate.alt}
                  fill
                  priority={index === 0}
                  className="object-cover"
                  sizes="100vw"
                />
              </div>
              <div className="mx-auto flex max-w-6xl items-baseline justify-between gap-6 px-6 py-5 md:px-10">
                <p className="font-[family-name:var(--font-display)] text-2xl md:text-3xl">
                  <span className="mr-4 text-bronze">0{index + 1}</span>
                  {plate.name}
                </p>
                <p className="text-[0.7rem] tracking-[0.16em] text-muted-foreground uppercase">
                  {plate.note}
                </p>
              </div>
            </li>
          ))}
        </ol>

        <section className="border-t border-border/70">
          <div className="mx-auto grid max-w-6xl gap-16 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:px-10 md:py-28">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-4xl leading-tight md:text-5xl">
                The kitchen package
              </h2>
              <p className="mt-6 text-muted-foreground">
                Searching for{" "}
                {page.keywords.slice(0, 3).map((keyword, index) => (
                  <span key={keyword}>
                    {index > 0 ? ", " : ""}
                    <strong className="font-medium text-foreground">
                      {keyword}
                    </strong>
                  </span>
                ))}
                ? Share drawings or photos and we will return a material
                proposal with slab options for residential installs worldwide.
              </p>
              <Link
                href="/#enquiry"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "mt-10 h-12 rounded-none bg-primary px-8 text-primary-foreground hover:bg-primary/90",
                )}
              >
                Request material proposal
              </Link>
            </div>
            <ol className="divide-y divide-border/80 border-y border-border/80">
              {page.bullets.map((bullet, index) => (
                <li key={bullet} className="flex gap-6 py-6">
                  <span className="font-[family-name:var(--font-display)] text-2xl text-bronze">
                    0{index + 1}
                  </span>
                  <span className="pt-1 text-lg">{bullet}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <PageAnswers
          items={[
            {
              question: condensedCopy.kitchenProjectQuestion,
              answer: condensedCopy.kitchenProjectAnswer,
              href: "/#recent-project",
            },
          ]}
        />
      </main>
      <SiteFooter />
    </>
  );
}
