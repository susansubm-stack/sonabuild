import Link from "next/link";
import { ContactChatButtons } from "@/components/contact-chat-buttons";
import { company, factoryPartner, site } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function FactorySection({
  showPartnerFootnote = true,
}: {
  showPartnerFootnote?: boolean;
}) {
  return (
    <section id="export" className="scroll-mt-8 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-sm tracking-[0.18em] text-bronze uppercase">
          Building Materials Supplier China
        </p>

        <div className="mt-6 max-w-3xl">
          <h2 className="text-3xl leading-tight md:text-5xl">
            {company.legalName}
          </h2>
            <p className="mt-2 text-lg text-bronze">
              {site.formalName} ({site.name}) · {site.taglineSecondary}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {site.tagline}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {site.nameZh} / {site.nameZhAlt} · {site.taglineSecondaryZh}
            </p>
          <p className="mt-4 text-muted-foreground md:text-lg">
            {company.summary}
          </p>
        </div>

        <div className="mt-10 grid gap-6 border border-border/80 bg-graphite p-6 text-mist md:grid-cols-2 md:p-8">
          <div>
            <p className="text-xs tracking-[0.16em] text-white/60 uppercase">
              Legal entity
            </p>
            <p className="mt-2 font-medium">{company.legalName}</p>
            <p className="mt-4 text-xs tracking-[0.16em] text-white/60 uppercase">
              Operations
            </p>
            <p className="mt-2 text-sm text-white/80">{company.location}</p>
          </div>
          <div>
            <p className="text-xs tracking-[0.16em] text-white/60 uppercase">
              Instant chat
            </p>
            <div className="mt-3">
              <ContactChatButtons />
            </div>
            <p className="mt-4">
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-white/90 underline decoration-white/30 underline-offset-4"
              >
                {site.email}
              </a>
            </p>
            <p className="mt-2 text-sm text-white/75">
              Phone {site.phoneDisplay}
            </p>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="text-2xl md:text-3xl">Building Materials Sourcing China</h3>
          <ul className="mt-6 grid gap-8 sm:grid-cols-2">
            {company.capabilities.map((item) => (
              <li key={item.title}>
                <p className="font-medium">{item.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>

        {showPartnerFootnote ? (
          <aside className="mt-14 rounded-sm border border-border/70 bg-mist/40 p-6 text-sm text-muted-foreground md:p-8">
            <p className="text-xs tracking-[0.14em] text-foreground/70 uppercase">
              Supply note (not primary branding)
            </p>
            <p className="mt-3 max-w-3xl leading-relaxed">
              Selected cutting capacity in China&apos;s stone clusters may support
              CIJI-managed lots. Partner workshops are not featured on this site;
              all customer-facing export and QC are under{" "}
              <span className="text-foreground">{company.legalName}</span>.
              Registered partner reference on file: {factoryPartner.nameEn} (
              {factoryPartner.brandZh}) — Nan&apos;an area, for capacity only.
            </p>
          </aside>
        ) : null}

        <div className="mt-10">
          <Link
            href="/#enquiry"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 bg-graphite px-6 text-white hover:bg-graphite/90",
            )}
          >
            Request wholesale materials quote
          </Link>
        </div>
      </div>
    </section>
  );
}