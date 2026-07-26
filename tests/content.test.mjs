import assert from "node:assert/strict";
import test from "node:test";
import { Charset, Document } from "flexsearch";
import {
  extractWikiLinks,
  loadContent,
  makeResolver,
  plainText,
  validateRecords,
} from "../scripts/content-utils.mjs";

const loaded = loadContent();
const validation = validateRecords(loaded);
const records = validation.records;

test("validates every content entity and all internal relations", () => {
  assert.deepEqual(validation.errors, []);
  assert.equal(records.length, 8);
  assert.equal(new Set(records.map((record) => record.meta.id)).size, 8);
  assert.equal(new Set(records.map((record) => record.meta.slug)).size, 8);
});

test("resolves wiki targets by id, exact title, then alias", () => {
  const resolve = makeResolver(records);
  assert.equal(resolve("KB-FND-001")?.meta.title, "KV Cache");
  assert.equal(resolve("Token Budget")?.meta.id, "KB-SRV-003");
  assert.equal(resolve("取消传播")?.meta.id, "KB-SRV-002");
  assert.equal(resolve("UNKNOWN"), undefined);
});

test("extracts both wiki-link forms and supports backlinks", () => {
  const tokenBudget = records.find(
    (record) => record.meta.id === "KB-SRV-003",
  );
  assert.ok(tokenBudget);
  const links = extractWikiLinks(tokenBudget.body);
  assert.ok(links.some((link) => link.target === "EXP-001"));
  assert.ok(links.some((link) => link.target === "KV Cache"));

  const backlinks = records.filter((record) => {
    const targets = [
      ...record.meta.related,
      ...extractWikiLinks(record.body).map((link) => link.target),
    ];
    const resolve = makeResolver(records);
    return targets.some(
      (target) => resolve(target)?.meta.id === tokenBudget.meta.id,
    );
  });
  assert.ok(backlinks.some((record) => record.meta.id === "KB-FND-001"));
  assert.ok(backlinks.some((record) => record.meta.id === "EXP-001"));
});

test("rejects an unknown internal relation", () => {
  const broken = records.map((record, index) =>
    index === 0
      ? {
          ...record,
          meta: { ...record.meta, related: ["DOES-NOT-EXIST"] },
        }
      : record,
  );
  const result = validateRecords(broken);
  assert.ok(result.errors.some((error) => error.includes("无法解析")));
});

test("CJK and technical-term search finds expected entities", () => {
  const index = new Document({
    tokenize: "forward",
    encoder: Charset.CJK,
    document: {
      id: "id",
      index: ["id", "title", "aliases", "summary", "tags", "body"],
    },
  });
  for (const record of records) {
    index.add({
      id: record.meta.id,
      title: record.meta.title,
      aliases: record.meta.aliases,
      summary: record.meta.summary,
      tags: record.meta.tags,
      body: plainText(record.source),
    });
  }

  function ids(query) {
    return new Set(
      index
        .search(query, { suggest: true })
        .flatMap((group) => group.result)
        .map(String),
    );
  }

  assert.ok(ids("KV Cache").has("KB-FND-001"));
  assert.ok(ids("TTFT").has("KB-FND-002"));
  assert.ok(ids("Cancellation").has("KB-SRV-002"));
  assert.ok(ids("取消").has("KB-SRV-002"));
  assert.ok(ids("EXP-001").has("EXP-001"));
});
