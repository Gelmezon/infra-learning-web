import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { z } from "zod";

export const contentTypes = [
  "knowledge",
  "roadmap-stage",
  "experiment",
  "glossary",
  "project-report",
];

export const contentStatuses = [
  "DRAFT",
  "REVIEW",
  "VERIFIED",
  "STALE",
  "ARCHIVED",
  "PLANNED",
  "READY",
  "RUNNING",
  "COMPLETED",
  "FAILED",
  "INVALID",
];

const isoDate = /^\d{4}-\d{2}-\d{2}$/;

export const contentMetaSchema = z.object({
  id: z.string().min(2),
  type: z.enum(contentTypes),
  title: z.string().min(2),
  slug: z.string().regex(/^\/[a-z0-9][a-z0-9/-]*$/),
  summary: z.string().min(12),
  status: z.enum(contentStatuses),
  created_at: z.string().regex(isoDate),
  updated_at: z.string().regex(isoDate),
  verified_at: z.string().regex(isoDate).nullable().optional(),
  engine_version: z.string().nullable().optional(),
  request_path_node: z.string().nullable().optional(),
  tags: z.array(z.string()).min(1),
  aliases: z.array(z.string()),
  related: z.array(z.string()),
});

export function walkContent(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory()
      ? walkContent(path)
      : entry.name.endsWith(".mdx")
        ? [path]
        : [];
  });
}

export function loadContent(root = process.cwd()) {
  return walkContent(join(root, "content")).map((path) => {
    const source = readFileSync(path, "utf8");
    const parsed = matter(source);
    return { path, source, body: parsed.content, meta: parsed.data };
  });
}

export function extractWikiLinks(source) {
  return [...source.matchAll(/\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g)].map(
    (match) => ({
      label: match[1].trim(),
      target: (match[2] ?? match[1]).trim(),
    }),
  );
}

export function makeResolver(records) {
  const byId = new Map(records.map((record) => [record.meta.id, record]));
  const byTitle = new Map(
    records.map((record) => [record.meta.title, record]),
  );
  const byAlias = new Map();
  for (const record of records) {
    for (const alias of record.meta.aliases ?? []) byAlias.set(alias, record);
  }
  return (target) =>
    byId.get(target) ?? byTitle.get(target) ?? byAlias.get(target);
}

export function validateRecords(records) {
  const errors = [];
  const valid = [];

  for (const record of records) {
    const result = contentMetaSchema.safeParse(record.meta);
    if (!result.success) {
      errors.push(
        `${record.path}: ${result.error.issues
          .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
          .join("; ")}`,
      );
      continue;
    }
    valid.push({ ...record, meta: result.data });
  }

  const uniqueFields = ["id", "slug", "title"];
  for (const field of uniqueFields) {
    const values = new Map();
    for (const record of valid) {
      const value = record.meta[field];
      if (values.has(value)) {
        errors.push(
          `${record.path}: ${field} 与 ${values.get(value)} 重复（${value}）`,
        );
      } else {
        values.set(value, record.path);
      }
    }
  }

  const aliases = new Map();
  for (const record of valid) {
    for (const alias of record.meta.aliases) {
      if (aliases.has(alias)) {
        errors.push(
          `${record.path}: alias 与 ${aliases.get(alias)} 重复（${alias}）`,
        );
      } else {
        aliases.set(alias, record.path);
      }
    }
  }

  const resolve = makeResolver(valid);
  for (const record of valid) {
    for (const target of record.meta.related) {
      if (!resolve(target)) {
        errors.push(`${record.path}: related 无法解析（${target}）`);
      }
    }
    for (const link of extractWikiLinks(record.body)) {
      if (!resolve(link.target)) {
        errors.push(`${record.path}: 双向链接无法解析（${link.target}）`);
      }
    }
  }

  return { records: valid, errors };
}

export function plainText(source) {
  return source
    .replace(/^---[\s\S]*?---/m, " ")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[\[([^\]|]+?)(?:\|[^\]]+?)?\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#*_>`~|{}[\]]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
