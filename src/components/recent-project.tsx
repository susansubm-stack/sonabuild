import Image from "next/image";
import { condensedCopy } from "@/lib/site";

const photos = [
  {
    src: condensedCopy.wardrobePhoto,
    alt: condensedCopy.wardrobePhotoAlt,
  },
  {
    src: condensedCopy.stonePhoto,
    alt: condensedCopy.stonePhotoAlt,
  },
] as const;

export function RecentProject() {
  return (
    <section
      id="recent-project"
      className="scroll-mt-8 border-b border-border/70 py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <p className="text-sm tracking-[0.18em] text-bronze uppercase">
          Recent project
        </p>
        <h2 className="mt-3 max-w-3xl text-3xl leading-tight md:text-5xl">
          {condensedCopy.recentProjectTitle}
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground md:text-lg">
          {condensedCopy.recentProjectBody}
        </p>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {photos.map((photo) => (
            <div key={photo.src} className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          ))}
        </div>

        <dl className="mt-14 grid gap-10 md:grid-cols-2">
          <div>
            <dt className="text-xl md:text-2xl">
              {condensedCopy.wholeHouseQuestion}
            </dt>
            <dd className="mt-3 text-muted-foreground">
              {condensedCopy.wholeHouseAnswer}
            </dd>
          </div>
          <div>
            <dt className="text-xl md:text-2xl">
              {condensedCopy.wardrobeFinishesQuestion}
            </dt>
            <dd className="mt-3 text-muted-foreground">
              {condensedCopy.wardrobeFinishesAnswer}
            </dd>
          </div>
          <div>
            <dt className="text-xl md:text-2xl">
              {condensedCopy.wardrobeDrawingsQuestion}
            </dt>
            <dd className="mt-3 text-muted-foreground">
              {condensedCopy.wardrobeDrawingsAnswer}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
