import type { Metadata } from "next";
import Link from "next/link";
import { StatusBadge } from "@/components/content/StatusBadge";
import { getContentForSection } from "@/lib/content/registry";

export const metadata: Metadata = {
  title: "实验室",
  description: "记录假设、环境、Workload、原始数据、结论与失败。",
};

export default function LabsPage() {
  const experiments = getContentForSection("labs");
  return (
    <main className="system-page" id="main-content">
      <header className="system-hero">
        <div>
          <p className="section-label">LABS · REPRODUCIBLE FIRST</p>
          <h1>实验不是结论的装饰，而是判断的证据链</h1>
        </div>
        <p>
          当前没有接入 GPU 环境与原始数据。实验档案仅保存设计，
          明确标记为 PLANNED；页面不会展示虚构图表。
        </p>
      </header>

      <section className="lab-policy">
        {[
          ["环境冻结", "GPU、Driver、CUDA、引擎、模型与 Commit"],
          ["变量分离", "控制变量、自变量、Workload 与随机种子"],
          ["数据可追溯", "CSV / JSON / Notebook / 实验配置"],
          ["失败保留", "INVALID 不删除，只说明为何无法支持结论"],
        ].map(([title, body], index) => (
          <div key={title}>
            <span>0{index + 1}</span>
            <strong>{title}</strong>
            <p>{body}</p>
          </div>
        ))}
      </section>

      <section className="experiment-list">
        <div className="list-head">
          <span>实验 ID</span>
          <span>假设 / 主题</span>
          <span>Workload</span>
          <span>状态</span>
          <span />
        </div>
        {experiments.map((record) => (
          <Link href={record.meta.slug} key={record.meta.id}>
            <code>{record.meta.id}</code>
            <div>
              <strong>{record.meta.title}</strong>
              <p>{record.meta.summary}</p>
            </div>
            <span>{record.meta.tags.find((tag) => tag.startsWith("WL-"))}</span>
            <StatusBadge status={record.meta.status} compact />
            <i aria-hidden="true">→</i>
          </Link>
        ))}
      </section>
    </main>
  );
}
