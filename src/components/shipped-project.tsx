import Image from "next/image";
import { georgiaShipment, texasProject, company, site } from "@/lib/site";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const briefMailto = `mailto:${site.email}?subject=${encodeURIComponent(
  "Project brief",
)}&body=${encodeURIComponent(
  `${georgiaShipment.briefItems.map((item) => `${item}:\n`).join("\n")}`,
)}`;

export function ShippedProject() {
  return (
    <section
      id="shipped"
      className="scroll-mt-8 border-b border-border/70 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-sm tracking-[0.18em] text-bronze uppercase">
          Projects
        </p>
        <h2 className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">
          Georgia and Texas are separate orders.
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
          {company.legalName} ({site.formalName}), Foshan.
        </p>

        <article className="mt-14 border-t border-border/70 pt-10">
          <p className="text-sm tracking-[0.18em] text-bronze uppercase">
            {georgiaShipment.destination}
          </p>
          <h3 className="mt-3 text-2xl leading-tight md:text-4xl">
            Furniture, doors and windows, and stone. Shipped.
          </h3>
          <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
            Doors and windows typically take{" "}
            {georgiaShipment.doorsWindowsLeadTime}. The date moves with the
            order.
          </p>
        </article>

        <article className="mt-14 border-t border-border/70 pt-10">
          <p className="text-sm tracking-[0.18em] text-bronze uppercase">
            {texasProject.destination}
          </p>
          <h3 className="mt-3 text-2xl leading-tight md:text-4xl">
            Stone table, cabinets, and chairs.
          </h3>

          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <figure>
              <div className="relative aspect-[3/4] overflow-hidden bg-mist">
                <Image
                  src={texasProject.cabinetPhoto}
                  alt={texasProject.cabinetPhotoAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Cabinets for the Texas project.
              </figcaption>
            </figure>

            <figure>
              <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                <Image
                  src={texasProject.stoneSlabPhoto}
                  alt={texasProject.stoneSlabAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Stone for the Texas table.
              </figcaption>
            </figure>

            <figure>
              <div className="relative aspect-[4/3] overflow-hidden bg-mist">
                <Image
                  src={texasProject.stoneSlabYardPhoto}
                  alt={texasProject.stoneSlabYardAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                The same stone, lit from behind.
              </figcaption>
            </figure>

            <figure>
              <video
                className="aspect-[9/16] w-full bg-mist object-contain"
                controls
                playsInline
                preload="metadata"
                poster={texasProject.stoneTablePoster}
              >
                <source src={texasProject.stoneTableVideo} type="video/mp4" />
              </video>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Stone table for the Texas project.
              </figcaption>
            </figure>

            <figure>
              <video
                className="aspect-[9/16] w-full bg-mist object-contain"
                controls
                playsInline
                preload="metadata"
              >
                <source src={texasProject.stoneEdgeVideo} type="video/mp4" />
              </video>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Edge of the Texas stone table.
              </figcaption>
            </figure>

            <figure>
              <video
                className="aspect-[9/16] w-full bg-mist object-contain"
                controls
                playsInline
                preload="metadata"
                poster={texasProject.chairArmPoster}
              >
                <source src={texasProject.chairArmVideo} type="video/mp4" />
              </video>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Chair for the Texas project.
              </figcaption>
            </figure>

            <figure>
              <video
                className="aspect-[9/16] w-full bg-mist object-contain"
                controls
                playsInline
                preload="metadata"
                poster={texasProject.chairSwivelPoster}
              >
                <source
                  src={texasProject.chairSwivelVideo}
                  type="video/mp4"
                />
              </video>
              <figcaption className="mt-3 text-sm text-muted-foreground">
                Second chair for the Texas project.
              </figcaption>
            </figure>
          </div>
        </article>

        <div className="mt-14 border-t border-border/70 pt-10">
          <a
            href={briefMailto}
            className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")}
          >
            Email the next project
          </a>
          <p className="mt-4 text-sm text-foreground">{site.email}</p>
          <ul className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2 md:max-w-xl">
            {georgiaShipment.briefItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
