import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { visit } from "unist-util-visit";

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory()
      ? walk(path)
      : entry.name.endsWith(".mdx")
        ? [path]
        : [];
  });
}

function targetIndex(root) {
  const records = walk(join(root, "content")).map((path) => {
    const { data } = matter(readFileSync(path, "utf8"));
    return data;
  });
  const byId = new Map();
  const byTitle = new Map();
  const byAlias = new Map();

  for (const record of records) {
    byId.set(record.id, record.slug);
    byTitle.set(record.title, record.slug);
    for (const alias of record.aliases ?? []) byAlias.set(alias, record.slug);
  }

  return (target) =>
    byId.get(target) ?? byTitle.get(target) ?? byAlias.get(target);
}

export function remarkWikiLinks(options = {}) {
  const root = options.root ?? process.cwd();
  const resolve = targetIndex(root);

  return (tree, file) => {
    visit(tree, "text", (node, index, parent) => {
      if (
        index === undefined ||
        !parent ||
        parent.type === "link" ||
        parent.type === "linkReference"
      ) {
        return;
      }

      const expression = /\[\[([^\]|]+?)(?:\|([^\]]+?))?\]\]/g;
      const children = [];
      let cursor = 0;
      let match;

      while ((match = expression.exec(node.value)) !== null) {
        if (match.index > cursor) {
          children.push({
            type: "text",
            value: node.value.slice(cursor, match.index),
          });
        }

        const label = match[1].trim();
        const target = (match[2] ?? match[1]).trim();
        const url = resolve(target);
        if (!url) {
          file.fail(`无法解析双向链接：${target}`, node);
          return;
        }

        children.push({
          type: "link",
          url,
          data: { hProperties: { className: ["wiki-link"] } },
          children: [{ type: "text", value: label }],
        });
        cursor = expression.lastIndex;
      }

      if (children.length === 0) return;
      if (cursor < node.value.length) {
        children.push({ type: "text", value: node.value.slice(cursor) });
      }
      parent.children.splice(index, 1, ...children);
      return index + children.length;
    });
  };
}
