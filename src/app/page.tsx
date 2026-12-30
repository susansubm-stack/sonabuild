import Image from "next/image";
import Link from "next/link";
import { ContactChatButtons } from "@/components/contact-chat-buttons";
import { EnquiryForm } from "@/components/enquiry-form";
import { BrandPillars } from "@/components/brand-pillars";
import { CompanyNote } from "@/components/company-note";
import { HomeHero } from "@/components/home-hero";
import { RecentProject } from "@/components/recent-project";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { collections, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        <HomeHero />

        <BrandPillars />

        <CompanyNote />

        <RecentProject />

        {/* Collections */}
        <section id="collections" className="scroll-mt-8 py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <p className="text-sm tracking-[0.18em] text-bronze uppercase">
              Rooms
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">
              Where the materials go.
            </h2>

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
                      Open →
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
                Send the drawings.
              </h2>
              <p className="mt-4 text-muted-foreground md:text-lg">
                Tell us the rooms, the stone you have in mind, and where the
                project is. We reply with a material proposal.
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
