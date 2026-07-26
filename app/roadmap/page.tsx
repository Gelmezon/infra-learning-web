import type { Metadata } from "next";
import Link from "next/link";
import { roadmapPhases } from "@/lib/site";

export const metadata: Metadata = {
  title: "学习路线",
  description: "从推理基础到反馈控制的 12 周 LLM Serving 工程路线。",
};

export default function RoadmapPage() {
  return (
    <main className="system-page" id="main-content">
      <header className="system-hero">
        <div>
          <p className="section-label">ROADMAP · 12 WEEKS</p>
          <h1>从概念理解，走到可验证的工程判断</h1>
        </div>
        <p>
          路线围绕同一条请求链路逐层展开。当前没有可靠进度来源，
          因此所有阶段显示“待同步”，不生成完成比例。
        </p>
      </header>

      <section className="roadmap-callout">
        <div>
          <span>唯一方法</span>
          <strong>问题 → 假设 → 实验 → 数据 → 结论 → 系统修改</strong>
        </div>
        <Link href="/labs/exp-001">查看第一个待验证实验 →</Link>
      </section>

      <section className="roadmap-grid">
        {roadmapPhases.map((phase, index) => (
          <article key={phase.id}>
            <div className="phase-number">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>待同步</span>
            </div>
            <p>{phase.id}</p>
            <h2>{phase.title}</h2>
            <div>
              <small>阶段产出</small>
              <strong>{phase.output}</strong>
            </div>
            {index === 0 ? (
              <Link href="/fundamentals/kv-cache">进入当前知识切片 →</Link>
            ) : (
              <span className="planned-link">内容将在对应阶段沉淀</span>
            )}
          </article>
        ))}
      </section>

      <section className="acceptance-strip">
        <p className="section-label">FIRST WEEK ACCEPTANCE</p>
        <div>
          {[
            ["01", "从首页进入路线"],
            ["02", "打开 KV Cache"],
            ["03", "跳转 Token Budget"],
            ["04", "查看关联实验"],
            ["05", "返回项目架构"],
            ["06", "搜索 TTFT"],
          ].map(([number, label]) => (
            <div key={number}>
              <span>{number}</span>
              <strong>{label}</strong>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
