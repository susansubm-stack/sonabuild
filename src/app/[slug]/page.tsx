import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BathroomMaterialsPage } from "@/components/bathroom-materials-page";
import { KitchenMaterialsPage } from "@/components/kitchen-materials-page";
import { SeoTopicPage } from "@/components/seo-topic-page";
import { seoPages, site } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

function findPage(slug: string) {
  return seoPages.find((page) => page.slug === slug);
}

export async function generateStaticParams() {
  return seoPages.map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = findPage(slug);
  if (!page) return {};

  const url = `${site.url}/${page.slug}`;

  return {
    title: page.metaTitle,
    description: page.description,
    keywords: [...page.keywords],
    alternates: { canonical: url },
    openGraph: {
      title: `${page.metaTitle} | ${site.name}`,
      description: page.description,
      url,
      type: "website",
      images: [{ url: page.image, alt: page.imageAlt }],
    },
  };
}

export default async function TopicPage({ params }: Props) {
  const { slug } = await params;
  const page = findPage(slug);
  if (!page) notFound();
  if (page.slug === "kitchen-countertops") {
    return <KitchenMaterialsPage page={page} />;
  }
  if (page.slug === "bathroom-vanities") {
    return <BathroomMaterialsPage page={page} />;
  }
  return <SeoTopicPage page={page} />;
}
