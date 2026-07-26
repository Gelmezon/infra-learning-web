import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import GithubSlugger from "github-slugger";
import {
  extractWikiLinks,
  loadContent,
  plainText,
  validateRecords,
} from "./content-utils.mjs";

const root = process.cwd();
const validation = validateRecords(loadContent(root));
if (validation.errors.length) {
  throw new Error(validation.errors.join("\n"));
}

const manifest = validation.records
  .map((record) => {
    const slugger = new GithubSlugger();
    const toc = record.body
      .split("\n")
      .map((line) => line.match(/^(#{2,3})\s+(.+?)\s*$/))
      .filter(Boolean)
      .map((match) => {
        const label = match[2]
          .replace(/[`*_]/g, "")
          .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
        return {
          id: slugger.slug(label),
          label,
          level: match[1].length,
        };
      });

    return {
      id: record.meta.id,
      bodyText: plainText(record.source),
      toc,
      wikiTargets: extractWikiLinks(record.body).map((link) => link.target),
    };
  })
  .sort((a, b) => a.id.localeCompare(b.id));

const directory = join(root, "generated");
mkdirSync(directory, { recursive: true });
writeFileSync(
  join(directory, "content-manifest.json"),
  `${JSON.stringify(manifest, null, 2)}\n`,
);
console.log(`内容索引已生成：${manifest.length} 个实体。`);
