import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocShell } from "@/components/content/DocShell";
import { contentRecords, getContentBySlug } from "@/lib/content/registry";

export function generateStaticParams() {
  return contentRecords.map((record) => {
    const [, section, slug] = record.meta.slug.split("/");
    return { section, slug };
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string; slug: string }>;
}): Promise<Metadata> {
  const { section, slug } = await params;
  const record = getContentBySlug(`/${section}/${slug}`);
  if (!record) return {};
  return {
    title: record.meta.title,
    description: record.meta.summary,
    keywords: record.meta.tags,
    other: {
      "content-id": record.meta.id,
      "content-status": record.meta.status,
      "last-verified": record.meta.verified_at ?? "unverified",
    },
  };
}

export default async function ContentPage({
  params,
}: {
  params: Promise<{ section: string; slug: string }>;
}) {
  const { section, slug } = await params;
  const record = getContentBySlug(`/${section}/${slug}`);
  if (!record) notFound();
  return <DocShell record={record} />;
}
