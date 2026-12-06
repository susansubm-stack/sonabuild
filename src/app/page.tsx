import Image from "next/image";
import Link from "next/link";
import { ContactChatButtons } from "@/components/contact-chat-buttons";
import { EnquiryForm } from "@/components/enquiry-form";
import { BrandPillars } from "@/components/brand-pillars";
import { HomeHero, LookSwitcher, parseHomeLook } from "@/components/home-hero";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SignatureStoneGallery } from "@/components/signature-stone-gallery";
import {
  MansionApplicationsGallery,
  QuartziteGallery,
} from "@/components/stone-galleries";
import {
  collections,
  fabrication,
  faqs,
  materials,
  processSteps,
  site,
} from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ look?: string | string[] }>;
}) {
  const look = parseHomeLook((await searchParams).look);

  return (
    <>
      <SiteHeader look={look} />
      <LookSwitcher look={look} />

      <main className="flex-1">
        <HomeHero look={look} />

        <BrandPillars />

        {/* Collections */}
        <section id="collections" className="scroll-mt-8 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <p className="text-sm tracking-[0.18em] text-bronze uppercase">
              Home building materials
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">
              Kitchen Design, Custom Cabinets, and whole-house finishes.
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
              From Luxury Home Design and Modern Villa kitchens to Home
              Renovation packages — building materials coordinated for Dream
              Home projects, sourced as one China program.
            </p>

            <div className="mt-14 grid gap-10 md:grid-cols-2">
              {collections.map((item) => (
                <Link key={item.id} href={item.href} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <h3 className="text-2xl md:text-3xl">{item.title}</h3>
                    <span className="text-sm text-bronze transition-transform group-hover:translate-x-1">
                      View guide →
                    </span>
                  </div>
                  <p className="mt-2 max-w-md text-muted-foreground">
                    {item.blurb}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <QuartziteGallery compact />
        <SignatureStoneGallery compact />
        <MansionApplicationsGallery compact />
        {/* Materials comparison */}
        <section
          id="materials"
          className="scroll-mt-8 border-y border-border/70 bg-mist/50 py-20 md:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <p className="text-sm tracking-[0.18em] text-bronze uppercase">
              Construction materials
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">
              Home Building Materials for Interior Design projects.
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
              Stone and surface Construction Materials matched to Kitchen
              Cabinets, Windows and Doors, and Whole House Customization
              schedules.
            </p>

            <div className="mt-12 overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="py-3 pr-4 font-medium">Stone</th>
                    <th className="py-3 pr-4 font-medium">Look</th>
                    <th className="py-3 pr-4 font-medium">Best for</th>
                    <th className="py-3 pr-4 font-medium">Notes</th>
                    <th className="py-3 font-medium">Thickness</th>
                  </tr>
                </thead>
                <tbody>
                  {materials.map((row) => (
                    <tr key={row.name} className="border-b border-border/70">
                      <td className="py-4 pr-4 font-[family-name:var(--font-display)] text-lg">
                        {row.name}
                      </td>
                      <td className="py-4 pr-4 text-muted-foreground">
                        {row.look}
                      </td>
                      <td className="py-4 pr-4">{row.bestFor}</td>
                      <td className="py-4 pr-4 text-muted-foreground">
                        {row.notes}
                      </td>
                      <td className="py-4 whitespace-nowrap">{row.thickness}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Fabrication specs */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <p className="text-sm tracking-[0.18em] text-bronze uppercase">
              Fabrication
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">
              Honed edges, cutouts, and bookmatch — gallery-quiet detailing.
            </h2>
            <ul className="mt-12 grid gap-10 sm:grid-cols-2">
              {fabrication.map((item) => (
                <li key={item.title}>
                  <h3 className="text-xl md:text-2xl">{item.title}</h3>
                  <p className="mt-2 max-w-md text-muted-foreground">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Custom process */}
        <section
          id="custom"
          className="scroll-mt-8 border-y border-border/70 bg-mist/50 py-20 md:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <p className="text-sm tracking-[0.18em] text-bronze uppercase">
              Project path
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl leading-tight md:text-5xl">
              From project brief to China export crates.
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground md:text-lg">
              Importers and project buyers use SonaBuild as a Building
              Materials Supplier China and Construction Materials Supplier for
              Whole House Customization programs.
            </p>

            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {processSteps.map((step) => (
                <li key={step.step}>
                  <p className="font-[family-name:var(--font-display)] text-4xl text-bronze">
                    {step.step}
                  </p>
                  <h3 className="mt-3 text-xl">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Why */}
        <section id="why" className="scroll-mt-8 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1.1fr_0.9fr] md:items-center md:px-8">
            <div>
              <p className="text-sm tracking-[0.18em] text-bronze uppercase">
                Why SonaBuild
              </p>
              <h2 className="mt-3 text-3xl leading-tight md:text-5xl">
                China Building Materials Supplier for project RFQs.
              </h2>
              <p className="mt-5 text-muted-foreground md:text-lg">
                SonaBuild supports Building Materials Sourcing China and One
                Stop Building Materials programs — Custom Cabinet Manufacturer
                coordination, Wholesale Building Materials lots, and export QC
                under FOSHAN CIJI TECHNOLOGY CO., LTD.
              </p>
              <ul className="mt-8 space-y-4 text-foreground">
                <li className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-bronze" />
                  <span>
                    Home Remodeling and Home Renovation packages with Kitchen
                    Cabinets, Custom Cabinets, and stone surfaces.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-bronze" />
                  <span>
                    Building Materials Sourcing China with photo approval and
                    lot control.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-bronze" />
                  <span>
                    Construction Materials Supplier workflows for villa,
                    apartment, and hotel projects.
                  </span>
                </li>
              </ul>
            </div>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/scenes/sona-project-sourcing.jpg"
                alt="China project sourcing consultation — materials and drawings"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          className="scroll-mt-8 border-t border-border/70 bg-mist/50 py-20 md:py-28"
        >
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <p className="text-sm tracking-[0.18em] text-bronze uppercase">
              FAQ
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl leading-tight md:text-5xl">
              Answers for project buyers and sourcing partners.
            </h2>
            <dl className="mt-12 grid gap-10 md:grid-cols-2">
              {faqs.map((item) => (
                <div key={item.q}>
                  <dt className="text-xl leading-snug">{item.q}</dt>
                  <dd className="mt-3 text-muted-foreground">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Enquiry */}
        <section
          id="enquiry"
          className="scroll-mt-8 border-t border-border/70 bg-mist/50 py-20 text-foreground md:py-28"
        >
          <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.9fr_1.1fr] md:px-8">
            <div>
              <p className="text-sm tracking-[0.18em] text-bronze uppercase">
                Enquiry
              </p>
              <h2 className="mt-3 text-3xl leading-tight md:text-5xl">
                Request Building Materials Sourcing from China.
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Tell us Home Renovation, Kitchen Cabinets, Windows and Doors,
                or wholesale project scope — we return a China Building
                Materials Supplier proposal.
              </p>
              <div className="mt-10 space-y-4 text-sm text-foreground/85">
                <ContactChatButtons />
                <p>
                  Email{" "}
                  <a
                    className="text-foreground underline decoration-bronze/40 underline-offset-4"
                    href={`mailto:${site.email}`}
                  >
                    {site.email}
                  </a>
                </p>
                <p>
                  Phone{" "}
                  <a
                    className="text-foreground underline decoration-bronze/40 underline-offset-4"
                    href={`tel:${site.phoneTel}`}
                  >
                    {site.phoneDisplay}
                  </a>
                </p>
                <p>{site.companyLegalName}</p>
                <p className="text-muted-foreground">{site.location}</p>
              </div>
            </div>
            <div className="rounded-sm border border-border/80 bg-background p-6 text-foreground md:p-8">
              <EnquiryForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
