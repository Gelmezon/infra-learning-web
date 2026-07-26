"use client";

import Link from "next/link";
import { Charset, Document } from "flexsearch";
import { useMemo, useState } from "react";
import type { ContentType, SearchRecord } from "@/lib/content/types";
import { StatusBadge } from "@/components/content/StatusBadge";

type IndexableSearchRecord = SearchRecord &
  Record<string, string | string[] | null>;

const typeLabels: Record<ContentType, string> = {
  knowledge: "知识",
  "roadmap-stage": "路线",
  experiment: "实验",
  glossary: "术语",
  "project-report": "项目",
};

function excerpt(text: string, query: string) {
  const normalized = text.toLocaleLowerCase();
  const position = normalized.indexOf(query.toLocaleLowerCase());
  if (position < 0) return text.slice(0, 120);
  const start = Math.max(0, position - 46);
  const end = Math.min(text.length, position + query.length + 72);
  return `${start > 0 ? "…" : ""}${text.slice(start, end)}${
    end < text.length ? "…" : ""
  }`;
}

export function SearchInterface({
  records,
  compact = false,
  onNavigate,
}: {
  records: SearchRecord[];
  compact?: boolean;
  onNavigate?: () => void;
}) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<ContentType | "all">("all");
  const [status, setStatus] = useState<"all" | "current" | "planned">("all");

  const { index, recordMap } = useMemo(() => {
    const searchIndex = new Document<IndexableSearchRecord>({
      tokenize: "forward",
      encoder: Charset.CJK,
      document: {
        id: "id",
        index: ["id", "title", "aliases", "summary", "tags", "body"],
      },
    });
    const map = new Map<string, SearchRecord>();
    for (const record of records) {
      searchIndex.add(record as IndexableSearchRecord);
      map.set(record.id, record);
    }
    return { index: searchIndex, recordMap: map };
  }, [records]);

  const results = useMemo(() => {
    const value = query.trim();
    if (!value) return records;

    const weights: Record<string, number> = {
      id: 100,
      title: 90,
      aliases: 78,
      tags: 54,
      summary: 38,
      body: 16,
    };
    const scores = new Map<string, number>();
    const flexResults = index.search(value, {
      limit: 30,
      suggest: true,
    });

    for (const group of flexResults) {
      const field = String(group.field ?? "body");
      group.result.forEach((id, position) => {
        const key = String(id);
        scores.set(
          key,
          (scores.get(key) ?? 0) + (weights[field] ?? 8) - position,
        );
      });
    }

    const lower = value.toLocaleLowerCase();
    for (const record of records) {
      if (record.id.toLocaleLowerCase() === lower) {
        scores.set(record.id, (scores.get(record.id) ?? 0) + 180);
      }
      if (record.title.toLocaleLowerCase().includes(lower)) {
        scores.set(record.id, (scores.get(record.id) ?? 0) + 120);
      }
      if (record.aliases.some((alias) => alias.toLocaleLowerCase() === lower)) {
        scores.set(record.id, (scores.get(record.id) ?? 0) + 110);
      }
      if (record.body.toLocaleLowerCase().includes(lower)) {
        scores.set(record.id, (scores.get(record.id) ?? 0) + 20);
      }
    }

    return [...scores.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([id]) => recordMap.get(id))
      .filter((record): record is SearchRecord => Boolean(record));
  }, [index, query, recordMap, records]);

  const filtered = results.filter((record) => {
    if (type !== "all" && record.type !== type) return false;
    if (
      status === "planned" &&
      !["DRAFT", "PLANNED", "REVIEW"].includes(record.status)
    ) {
      return false;
    }
    if (
      status === "current" &&
      ["DRAFT", "PLANNED", "REVIEW"].includes(record.status)
    ) {
      return false;
    }
    return true;
  });

  return (
    <div className={compact ? "search-interface compact" : "search-interface"}>
      <label className="search-input-wrap">
        <span className="sr-only">搜索知识库</span>
        <span aria-hidden="true">⌕</span>
        <input
          autoFocus={compact}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="搜索 TTFT、KV Cache、SSE 或 EXP-001"
          value={query}
        />
        <kbd>⌘ K</kbd>
      </label>

      <div className="search-filters" aria-label="搜索筛选">
        <label>
          <span>类型</span>
          <select
            value={type}
            onChange={(event) =>
              setType(event.target.value as ContentType | "all")
            }
          >
            <option value="all">全部</option>
            {Object.entries(typeLabels).map(([value, label]) => (
              <option value={value} key={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>状态</span>
          <select
            value={status}
            onChange={(event) =>
              setStatus(event.target.value as typeof status)
            }
          >
            <option value="all">全部</option>
            <option value="current">已完成或验证</option>
            <option value="planned">草稿与待验证</option>
          </select>
        </label>
        <span className="result-count" aria-live="polite">
          {filtered.length} 个结果
        </span>
      </div>

      <div className="search-results">
        {filtered.length ? (
          filtered.slice(0, compact ? 8 : 30).map((record) => (
            <Link href={record.url} key={record.id} onClick={onNavigate}>
              <div className="result-topline">
                <span>
                  {typeLabels[record.type]} · {record.id}
                </span>
                <StatusBadge status={record.status} compact />
              </div>
              <strong>{record.title}</strong>
              <p>{excerpt(record.body || record.summary, query)}</p>
              <div className="tag-row">
                {record.tags.slice(0, 4).map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </Link>
          ))
        ) : (
          <div className="empty-search">
            <strong>没有匹配结果</strong>
            <p>尝试参数名、指标名、实体 ID 或英文别名。</p>
          </div>
        )}
      </div>
    </div>
  );
}
