import Decode, {
  frontmatter as decodeMeta,
} from "@/content/fundamentals/decode.mdx";
import KvCache, {
  frontmatter as kvCacheMeta,
} from "@/content/fundamentals/kv-cache.mdx";
import Prefill, {
  frontmatter as prefillMeta,
} from "@/content/fundamentals/prefill.mdx";
import Experiment, {
  frontmatter as experimentMeta,
} from "@/content/labs/exp-001.mdx";
import Architecture, {
  frontmatter as architectureMeta,
} from "@/content/project/architecture.mdx";
import Cancellation, {
  frontmatter as cancellationMeta,
} from "@/content/serving/cancellation.mdx";
import Sse, { frontmatter as sseMeta } from "@/content/serving/sse.mdx";
import TokenBudget, {
  frontmatter as tokenBudgetMeta,
} from "@/content/serving/token-budget.mdx";
import manifest from "@/generated/content-manifest.json";
import type {
  ContentMeta,
  ContentRecord,
  SearchRecord,
} from "./types";

const contentModules = [
  { Component: Decode, meta: decodeMeta },
  { Component: KvCache, meta: kvCacheMeta },
  { Component: Prefill, meta: prefillMeta },
  { Component: Experiment, meta: experimentMeta },
  {
    Component: Architecture,
    meta: architectureMeta,
  },
  {
    Component: Cancellation,
    meta: cancellationMeta,
  },
  { Component: Sse, meta: sseMeta },
  {
    Component: TokenBudget,
    meta: tokenBudgetMeta,
  },
];

export const contentRecords: ContentRecord[] = contentModules
  .map(({ Component, meta }) => {
    const generated = manifest.find((item) => item.id === meta.id);
    if (!generated) throw new Error(`缺少构建时内容索引：${meta.id}`);
    return {
      meta,
      bodyText: generated.bodyText,
      toc: generated.toc,
      wikiTargets: generated.wikiTargets,
      Component,
    };
  })
  .sort((a, b) => a.meta.title.localeCompare(b.meta.title, "zh-CN"));

function maps() {
  const byId = new Map<string, ContentRecord>();
  const byTitle = new Map<string, ContentRecord>();
  const byAlias = new Map<string, ContentRecord>();
  for (const record of contentRecords) {
    byId.set(record.meta.id, record);
    byTitle.set(record.meta.title, record);
    for (const alias of record.meta.aliases) byAlias.set(alias, record);
  }
  return { byId, byTitle, byAlias };
}

const targetMaps = maps();

export function resolveContent(target: string) {
  return (
    targetMaps.byId.get(target) ??
    targetMaps.byTitle.get(target) ??
    targetMaps.byAlias.get(target)
  );
}

export function getContentBySlug(slug: string) {
  return contentRecords.find((record) => record.meta.slug === slug);
}

export function getContentForSection(section: string) {
  return contentRecords.filter((record) =>
    record.meta.slug.startsWith(`/${section}/`),
  );
}

function outboundTargets(record: ContentRecord) {
  const targets = new Set([...record.meta.related, ...record.wikiTargets]);
  return [...targets]
    .map(resolveContent)
    .filter((item): item is ContentRecord => Boolean(item));
}

export function getRelatedContent(record: ContentRecord) {
  return outboundTargets(record).filter(
    (item) => item.meta.id !== record.meta.id,
  );
}

export function getBacklinks(record: ContentRecord) {
  return contentRecords.filter((candidate) =>
    outboundTargets(candidate).some(
      (target) => target.meta.id === record.meta.id,
    ),
  );
}

export function getSearchRecords(): SearchRecord[] {
  return contentRecords.map((record) => ({
    id: record.meta.id,
    url: record.meta.slug,
    type: record.meta.type,
    title: record.meta.title,
    summary: record.meta.summary,
    body: record.bodyText,
    tags: record.meta.tags,
    aliases: record.meta.aliases,
    status: record.meta.status,
    verifiedAt: record.meta.verified_at ?? null,
  }));
}

export function contentTypeLabel(type: ContentMeta["type"]) {
  return (
    {
      knowledge: "知识",
      "roadmap-stage": "路线",
      experiment: "实验",
      glossary: "术语",
      "project-report": "项目",
    } satisfies Record<ContentMeta["type"], string>
  )[type];
}
