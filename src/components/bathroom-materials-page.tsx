import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/json-ld";
import { PageAnswers } from "@/components/page-answers";
import { PageHeader } from "@/components/page-header";
import { SiteFooter } from "@/components/site-footer";
import { buttonVariants } from "@/components/ui/button";
import { company, site } from "@/lib/site";
import { cn } from "@/lib/utils";

type BathPage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
};

const rooms = [
  {
    src: "/scenes/pin-vanity-suite.jpg",
    alt: "Double vanity with a stone top, pale cabinets, and a framed mirror",
    index: "01",
    title: "Vanities and cabinets",
    body: "Stone tops on floor-standing or floating cabinets. Drawers, tall storage, and a double or single basin, cut to the drawing.",
  },
  {
    src: "/scenes/sona-spa-bath.jpg",
    alt: "Stone soaking tub set against travertine walls",
    index: "02",
    title: "Bathtubs",
    body: "Freestanding stone or solid-surface tubs, with the wall, floor, and deck in the same material.",
  },
  {
    src: "/scenes/pin-spa-renovation.jpg",
    alt: "Travertine bathroom with a walk-in shower, tub, and wood vanity",
    index: "03",
    title: "Showers",
    body: "Walk-in showers in large-format stone: walls, niche, bench, and floor, with a glass screen where the drawing calls for it.",
  },
] as const;

const details = [
  {
    index: "04",
    title: "Basins",
    body: "Undermount or integrated basins in the vanity top. Faucet holes are cut with the stone.",
  },
  {
    index: "05",
    title: "Stone and tile",
    body: "Limestone, travertine, marble, and quartzite for walls, floors, and niches. Honed or lightly polished.",
  },
  {
    index: "06",
    title: "Fittings, mirrors, light",
    body: "Faucets, mirrors, and lighting are specified with the stone so the metal and the surface read as one room.",
  },
] as const;

export function BathroomMaterialsPage({ page }: { page: BathPage }) {
  const jsonLd = {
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
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader />
      <main className="flex-1">
        <header className="mx-auto max-w-3xl px-6 py-20 md:px-8 md:py-28">
          <p className="text-[0.7rem] tracking-[0.28em] text-bronze uppercase">
            {site.formalName} · Bathroom
          </p>
          <h1 className="mt-5 font-[family-name:var(--font-display)] text-5xl leading-[1.05] md:text-6xl">
            {page.h1}
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground md:text-lg">
            {page.intro} Vanities, tubs, showers, basins, and the stone around
            them are planned as one room, then sourced and cut in China.
          </p>
        </header>

        <div className="border-t border-border/70">
          {rooms.map((room) => (
            <article
              key={room.index}
              className="grid border-b border-border/70 lg:grid-cols-2"
            >
              <div className="relative min-h-[420px]">
                <Image
                  src={room.src}
                  alt={room.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="flex flex-col justify-center px-6 py-14 md:px-14">
                <p className="font-[family-name:var(--font-display)] text-4xl text-bronze">
                  {room.index}
                </p>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl leading-tight">
                  {room.title}
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
                  {room.body}
                </p>
              </div>
            </article>
          ))}
        </div>

        <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
          <h2 className="font-[family-name:var(--font-display)] text-4xl">
            Also in the bathroom package
          </h2>
          <ul className="mt-12 divide-y divide-border/80 border-y border-border/80">
            {details.map((item) => (
              <li
                key={item.index}
                className="grid gap-3 py-7 md:grid-cols-[5rem_16rem_1fr] md:items-baseline"
              >
                <span className="font-[family-name:var(--font-display)] text-2xl text-bronze">
                  {item.index}
                </span>
                <span className="text-xl">{item.title}</span>
                <span className="text-muted-foreground">{item.body}</span>
              </li>
            ))}
          </ul>
          <Link
            href="/#enquiry"
            className={cn(
              buttonVariants({ size: "lg" }),
              "mt-12 h-12 rounded-none bg-primary px-8 text-primary-foreground hover:bg-primary/90",
            )}
          >
            Request a bathroom proposal
          </Link>
        </section>

        <PageAnswers items={[]} />
      </main>
      <SiteFooter />
    </>
  );
}
