import { site } from "@/lib/site";

export function StartContactLine() {
  return (
    <p className="text-muted-foreground">
      Send your drawings. WhatsApp or WeChat: {site.whatsappDisplay}. Email:{" "}
      <a
        className="text-foreground underline decoration-bronze/40 underline-offset-4"
        href={`mailto:${site.email}`}
      >
        {site.email}
      </a>
      .
    </p>
  );
}
