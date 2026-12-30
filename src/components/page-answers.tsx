import Link from "next/link";
import { StartContactLine } from "@/components/start-contact-line";
import { condensedCopy } from "@/lib/site";

type Answer = {
  question: string;
  answer: string;
  href?: string;
};

export function PageAnswers({
  items,
  showStart = true,
}: {
  items: readonly Answer[];
  showStart?: boolean;
}) {
  return (
    <section className="border-t border-border/70 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {items.length > 0 ? (
          <dl className="grid gap-10 md:grid-cols-2">
            {items.map((item) => (
              <div key={item.question}>
                <dt className="text-xl md:text-2xl">{item.question}</dt>
                <dd className="mt-3 text-muted-foreground">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="underline decoration-bronze/40 underline-offset-4 hover:text-bronze"
                    >
                      {item.answer}
                    </Link>
                  ) : (
                    item.answer
                  )}
                </dd>
              </div>
            ))}
          </dl>
        ) : null}
        {showStart ? (
          <div className={items.length > 0 ? "mt-12" : undefined}>
            <p className="text-xl md:text-2xl">{condensedCopy.startQuestion}</p>
            <div className="mt-3">
              <StartContactLine />
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
