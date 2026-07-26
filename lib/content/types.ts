import type { ComponentType } from "react";

export type ContentType =
  | "knowledge"
  | "roadmap-stage"
  | "experiment"
  | "glossary"
  | "project-report";

export type ContentStatus =
  | "DRAFT"
  | "REVIEW"
  | "VERIFIED"
  | "STALE"
  | "ARCHIVED"
  | "PLANNED"
  | "READY"
  | "RUNNING"
  | "COMPLETED"
  | "FAILED"
  | "INVALID";

export type ContentMeta = {
  id: string;
  type: ContentType;
  title: string;
  slug: string;
  summary: string;
  status: ContentStatus;
  created_at: string;
  updated_at: string;
  verified_at?: string | null;
  engine_version?: string | null;
  request_path_node?: string | null;
  tags: string[];
  aliases: string[];
  related: string[];
};

export type MdxModule = {
  default: ComponentType<{ components?: Record<string, unknown> }>;
  frontmatter: ContentMeta;
};

export type TocItem = {
  id: string;
  label: string;
  level: number;
};

export type ContentRecord = {
  meta: ContentMeta;
  bodyText: string;
  toc: TocItem[];
  wikiTargets: string[];
  Component: MdxModule["default"];
};

export type SearchRecord = {
  id: string;
  url: string;
  type: ContentType;
  title: string;
  summary: string;
  body: string;
  tags: string[];
  aliases: string[];
  status: ContentStatus;
  verifiedAt: string | null;
};
