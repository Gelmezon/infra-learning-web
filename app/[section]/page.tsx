import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/content/StatusBadge";
import { getContentForSection } from "@/lib/content/registry";
import { sections } from "@/lib/site";

export function generateStaticParams() {
  return sections
    .filter(
      (section) =>
        !["roadmap", "labs", "glossary"].includes(section.slug),
    )
    .map((section) => ({ section: section.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const current = sections.find((item) => item.slug === section);
  return {
    title: current?.label ?? "模块",
    description: current?.description,
  };
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const current = sections.find((item) => item.slug === section);
  if (!current) notFound();
  const records = getContentForSection(section);

  return (
    <main className="system-page" id="main-content">
      <header className="system-hero">
        <div>
          <p className="section-label">
            MODULE · {current.slug.toUpperCase()}
          </p>
          <h1>{current.label}</h1>
        </div>
        <p>{current.description}</p>
      </header>

      {records.length ? (
        <section className="content-card-grid">
          {records.map((record, index) => (
            <Link href={record.meta.slug} key={record.meta.id}>
              <div className="card-topline">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <StatusBadge status={record.meta.status} compact />
              </div>
              <p className="section-label">{record.meta.id}</p>
              <h2>{record.meta.title}</h2>
              <p>{record.meta.summary}</p>
              <div className="tag-row">
                {record.meta.tags.slice(0, 3).map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </section>
      ) : (
        <section className="planned-module">
          <span className="planned-glyph" aria-hidden="true">
            ○
          </span>
          <div>
            <p className="section-label">PLANNED MODULE</p>
            <h2>结构已预留，内容将在对应学习阶段沉淀</h2>
            <p>
              首周版本优先打通 KV Cache、Prefill、Decode、SSE、
              Cancellation 与 Token Budget 的证据链。
            </p>
          </div>
          <Link href="/roadmap">查看学习路线 →</Link>
        </section>
      )}
    </main>
  );
}
