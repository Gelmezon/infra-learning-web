import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "术语索引",
  description: "按请求链路和工程影响理解 LLM Serving 核心术语。",
};

const glossary = [
  {
    term: "KV Cache",
    layer: "MODEL / MEMORY",
    impact: "显存 · 带宽 · 并发",
    summary: "缓存历史 token 的 Key/Value，避免 Decode 时重复计算。",
    href: "/fundamentals/kv-cache",
  },
  {
    term: "Prefill",
    layer: "ENGINE / COMPUTE",
    impact: "TTFT · Compute",
    summary: "并行处理输入序列并建立初始 KV Cache 的阶段。",
    href: "/fundamentals/prefill",
  },
  {
    term: "Decode",
    layer: "ENGINE / MEMORY",
    impact: "TPOT · Bandwidth",
    summary: "自回归地逐步生成输出 token 的阶段。",
    href: "/fundamentals/decode",
  },
  {
    term: "TTFT",
    layer: "METRIC / LATENCY",
    impact: "体验 · 排队 · Prefill",
    summary: "从请求到达至首个可用输出之间的时间。",
    href: "/fundamentals/prefill",
  },
  {
    term: "TPOT",
    layer: "METRIC / LATENCY",
    impact: "流畅度 · Decode",
    summary: "首 token 之后生成每个输出 token 的平均耗时。",
    href: "/fundamentals/decode",
  },
  {
    term: "SSE",
    layer: "GATEWAY / PROTOCOL",
    impact: "流式 · 取消 · Flush",
    summary: "以 text/event-stream 承载事件序列的单向流式协议。",
    href: "/serving/sse",
  },
  {
    term: "Cancellation",
    layer: "END-TO-END / RELIABILITY",
    impact: "资源回收 · 成本",
    summary: "把客户端放弃信号沿 Gateway 传播至后端执行。",
    href: "/serving/cancellation",
  },
  {
    term: "Token Budget",
    layer: "GATEWAY / CONTROL",
    impact: "准入 · 公平性 · 风险",
    summary: "在执行前估计并预留请求可能消耗的 token 额度。",
    href: "/serving/token-budget",
  },
];

export default function GlossaryPage() {
  return (
    <main className="system-page" id="main-content">
      <header className="system-hero">
        <div>
          <p className="section-label">GLOSSARY · LAYER FIRST</p>
          <h1>术语只有回到请求链路，才会变成工程知识</h1>
        </div>
        <p>
          每个词条同时标明所属层级、主要影响和关联页面。搜索支持中文、
          英文、别名与实体 ID。
        </p>
      </header>

      <section className="glossary-grid">
        {glossary.map((item, index) => (
          <Link href={item.href} key={item.term}>
            <div>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <small>{item.layer}</small>
            </div>
            <h2>{item.term}</h2>
            <p>{item.summary}</p>
            <footer>
              <span>{item.impact}</span>
              <span aria-hidden="true">↗</span>
            </footer>
          </Link>
        ))}
      </section>
    </main>
  );
}
