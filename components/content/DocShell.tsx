import Link from "next/link";
import {
  contentRecords,
  contentTypeLabel,
  getBacklinks,
  getRelatedContent,
} from "@/lib/content/registry";
import { sections } from "@/lib/site";
import type { ContentRecord } from "@/lib/content/types";
import { mdxComponents } from "@/mdx-components";
import { StatusBadge } from "./StatusBadge";

export function DocShell({ record }: { record: ContentRecord }) {
  const { meta, Component } = record;
  const related = getRelatedContent(record);
  const backlinks = getBacklinks(record);
  const section = meta.slug.split("/")[1];
  const activeSection = sections.find((item) => item.slug === section);
  const sectionRecords = contentRecords.filter((item) =>
    item.meta.slug.startsWith(`/${section}/`),
  );

  return (
    <div className="doc-shell">
      <aside className="doc-sidebar" aria-label="本节导航">
        <p className="sidebar-eyebrow">当前模块</p>
        <Link className="sidebar-section-title" href={`/${section}`}>
          {activeSection?.label ?? section}
        </Link>
        <nav>
          {sectionRecords.map((item) => (
            <Link
              className={
                item.meta.id === meta.id ? "sidebar-link active" : "sidebar-link"
              }
              href={item.meta.slug}
              key={item.meta.id}
              aria-current={item.meta.id === meta.id ? "page" : undefined}
            >
              <span>{item.meta.title}</span>
              <span>{item.meta.status === "PLANNED" ? "○" : "·"}</span>
            </Link>
          ))}
        </nav>
      </aside>

      <main className="doc-main" id="main-content">
        <div className="breadcrumbs" aria-label="面包屑">
          <Link href="/">首页</Link>
          <span>/</span>
          <Link href={`/${section}`}>{activeSection?.label ?? section}</Link>
          <span>/</span>
          <span aria-current="page">{meta.title}</span>
        </div>

        <header className="article-header">
          <div className="article-kicker">
            <span>{contentTypeLabel(meta.type)}</span>
            <span>{meta.id}</span>
          </div>
          <h1>{meta.title}</h1>
          <p>{meta.summary}</p>
          <div className="article-meta">
            <StatusBadge status={meta.status} />
            <span>更新于 {meta.updated_at}</span>
            <span>
              {meta.verified_at
                ? `验证于 ${meta.verified_at}`
                : "尚未完成环境验证"}
            </span>
          </div>
          <div className="tag-row">
            {meta.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </header>

        <article className="prose">
          <Component components={mdxComponents} />
        </article>

        <section className="relation-section" aria-labelledby="related-title">
          <div>
            <p className="section-label">RELATIONS</p>
            <h2 id="related-title">把概念接回工程链路</h2>
          </div>
          <div className="relation-grid">
            <div>
              <h3>正向关联</h3>
              {related.length ? (
                related.map((item) => (
                  <Link href={item.meta.slug} key={item.meta.id}>
                    <span>{item.meta.title}</span>
                    <small>{item.meta.id}</small>
                  </Link>
                ))
              ) : (
                <p>暂无关联实体。</p>
              )}
            </div>
            <div>
              <h3>被哪些页面引用</h3>
              {backlinks.length ? (
                backlinks.map((item) => (
                  <Link href={item.meta.slug} key={item.meta.id}>
                    <span>{item.meta.title}</span>
                    <small>{item.meta.id}</small>
                  </Link>
                ))
              ) : (
                <p>暂无反向引用。</p>
              )}
            </div>
          </div>
        </section>
      </main>

      <aside className="doc-toc" aria-label="页内目录">
        <p className="sidebar-eyebrow">本页目录</p>
        {record.toc.length ? (
          <nav>
            {record.toc.map((item) => (
              <a
                href={`#${item.id}`}
                key={item.id}
                className={item.level === 3 ? "toc-subitem" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        ) : (
          <p className="muted">本页暂无二级标题。</p>
        )}
        <div className="toc-meta">
          <span>请求链路</span>
          <strong>{meta.request_path_node ?? "跨层级"}</strong>
          <span>适用版本</span>
          <strong>{meta.engine_version ?? "不绑定特定引擎"}</strong>
        </div>
      </aside>
    </div>
  );
}
