import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
const { default: worker } = await import(workerUrl.href);

function render(path) {
  return worker.fetch(
    new Request(`https://handbook.test${path}`, {
      headers: {
        accept: "text/html",
        host: "handbook.test",
        "x-forwarded-host": "handbook.test",
        "x-forwarded-proto": "https",
      },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the handbook home with final metadata and navigation", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>LLM Serving Handbook<\/title>/i);
  assert.match(html, /从 Java 后端到大模型推理 Infra/);
  assert.match(html, /学习路线/);
  assert.match(html, /KV Cache/);
  assert.match(html, /https:\/\/handbook\.test\/og\.png/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape/);
});

test("renders all system and vertical-slice routes", async () => {
  const paths = [
    "/roadmap",
    "/project/architecture",
    "/labs",
    "/glossary",
    "/search",
    "/fundamentals/kv-cache",
    "/fundamentals/prefill",
    "/fundamentals/decode",
    "/serving/sse",
    "/serving/cancellation",
    "/serving/token-budget",
    "/labs/exp-001",
  ];

  for (const path of paths) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.match(html, /LLM Serving Handbook/, path);
  }
});

test("marks content status and identifiers in rendered HTML", async () => {
  const draft = await (await render("/fundamentals/kv-cache")).text();
  assert.match(draft, /KB-FND-001/);
  assert.match(draft, /草稿/);
  assert.match(draft, /尚未完成环境验证/);

  const experiment = await (await render("/labs/exp-001")).text();
  assert.match(experiment, /EXP-001/);
  assert.match(experiment, /待验证/);
  assert.match(experiment, /尚不能下结论/);
});

test("returns a real 404 for unknown routes", async () => {
  const response = await render("/not-a-real-route");
  assert.equal(response.status, 404);
  assert.match(await response.text(), /请求没有命中任何知识节点/);
});

test("packages the bespoke social card", async () => {
  await access(new URL("../dist/client/og.png", import.meta.url));
});
