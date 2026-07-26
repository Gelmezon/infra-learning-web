import Link from "next/link";
import { StatusBadge } from "@/components/content/StatusBadge";
import { contentRecords } from "@/lib/content/registry";
import { requestPath, roadmapPhases } from "@/lib/site";

const metrics = [
  {
    name: "Goodput",
    definition: "满足目标 SLO 的有效请求吞吐",
    question: "吞吐增长是否真的转化为用户价值？",
  },
  {
    name: "P99 TTFT",
    definition: "尾部请求从到达到首个可用输出的时间",
    question: "排队、Prefill 还是网络刷新造成了等待？",
  },
  {
    name: "P99 Queue Time",
    definition: "请求在 Gateway 或引擎队列中的尾部等待",
    question: "容量压力是否在执行前已经积累？",
  },
  {
    name: "Preemption Rate",
    definition: "调度器为释放资源而中断请求的变化速率",
    question: "并发是否超过了 KV Cache 可承受范围？",
  },
  {
    name: "KV Cache Usage",
    definition: "可用 KV Cache 块的占用比例",
    question: "显存余量能否支撑下一批 Token？",
  },
];

const outcomes = [
  {
    eyebrow: "01 · MODEL STATE",
    title: "从 KV Cache 推导显存压力",
    description: "连接层数、KV Heads、序列长度、并发与 dtype。",
    href: "/fundamentals/kv-cache",
    state: "已建立知识页",
  },
  {
    eyebrow: "02 · STREAMING",
    title: "分清 TCP chunk、SSE event 与 token",
    description: "建立协议边界、取消传播和首字节路径。",
    href: "/serving/sse",
    state: "已建立知识页",
  },
  {
    eyebrow: "03 · CONTROL PLANE",
    title: "用 Token Budget 约束准入",
    description: "实验尚未执行，当前只保存假设、变量和验收方法。",
    href: "/serving/token-budget",
    state: "待验证",
  },
];

export default function Home() {
  const updates = [...contentRecords]
    .sort((a, b) => b.meta.updated_at.localeCompare(a.meta.updated_at))
    .slice(0, 5);

  return (
    <main id="main-content">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span>ENGINEERING KNOWLEDGE SYSTEM</span>
            <span>首周纵向切片 · 2026-07</span>
          </div>
          <h1>
            LLM Serving
            <br />
            <span>Handbook</span>
          </h1>
          <p>
            从 Java 后端到大模型推理 Infra：
            <br className="desktop-only" />
            用代码、指标和实验理解一次请求如何抵达 GPU。
          </p>
          <div className="hero-actions">
            <Link className="button primary" href="/roadmap">
              开始学习 <span aria-hidden="true">→</span>
            </Link>
            <Link className="button secondary" href="/project/architecture">
              查看项目
            </Link>
            <Link className="button text-button" href="/labs">
              查看实验报告
            </Link>
          </div>
        </div>
        <div className="hero-console" aria-label="项目状态概览">
          <div className="console-header">
            <span>request_trace.live</span>
            <span className="live-indicator">结构已建立</span>
          </div>
          <div className="console-flow">
            {[
              ["01", "Client request accepted", "protocol"],
              ["02", "Gateway evaluates budget", "control"],
              ["03", "Scheduler forms batch", "engine"],
              ["04", "KV blocks reserved", "memory"],
              ["05", "GPU starts prefill", "compute"],
            ].map(([id, text, layer]) => (
              <div key={id}>
                <span>{id}</span>
                <strong>{text}</strong>
                <small>{layer}</small>
              </div>
            ))}
          </div>
          <div className="console-footer">
            <span>DATA POLICY</span>
            <strong>未知指标 ≠ 0</strong>
            <p>基线实验完成前，所有数值区域只显示“等待验证”。</p>
          </div>
        </div>
      </section>

      <section className="request-section">
        <div className="section-heading">
          <div>
            <p className="section-label">01 · REQUEST PATH</p>
            <h2>跟着一次请求，定位每个知识点</h2>
          </div>
          <p>
            每篇内容都必须回答：它位于请求链路的哪里，消耗什么资源，
            又该用哪个指标验证？
          </p>
        </div>
        <div className="request-path" aria-label="LLM Serving 请求链路">
          {requestPath.map((node, index) => (
            <Link href={node.href} key={node.label}>
              <span className="node-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong>{node.label}</strong>
              <small>{node.caption}</small>
              {index < requestPath.length - 1 ? (
                <i aria-hidden="true">→</i>
              ) : null}
            </Link>
          ))}
        </div>
        <p className="diagram-summary">
          文字摘要：请求从客户端进入 Gateway，经过准入、排队和路由后抵达引擎调度器；
          调度器管理 KV Cache，最终把 Prefill 与 Decode 工作提交给 GPU。
        </p>
      </section>

      <section className="outcomes-section">
        <div className="section-heading">
          <div>
            <p className="section-label">02 · CURRENT OUTPUTS</p>
            <h2>先展示判断链路，再等待真实数字</h2>
          </div>
          <Link className="inline-link" href="/labs">
            打开实验档案 <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="outcome-grid">
          {outcomes.map((item) => (
            <Link href={item.href} key={item.title}>
              <span className="section-label">{item.eyebrow}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div>
                <span>{item.state}</span>
                <span aria-hidden="true">↗</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="roadmap-preview">
        <div className="section-heading">
          <div>
            <p className="section-label">03 · 12-WEEK ROADMAP</p>
            <h2>路线已经就位，进度等待作者同步</h2>
          </div>
          <Link className="inline-link" href="/roadmap">
            查看完整路线 <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="phase-track">
          {roadmapPhases.map((phase, index) => (
            <div key={phase.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{phase.id}</strong>
              <p>{phase.title}</p>
              <small>待同步</small>
            </div>
          ))}
        </div>
      </section>

      <section className="metrics-section">
        <div className="section-heading inverse">
          <div>
            <p className="section-label">04 · MEASUREMENT</p>
            <h2>五个指标，五个工程问题</h2>
          </div>
          <p>首版保留定义和问题，不用示例数字替代真实基线。</p>
        </div>
        <div className="metric-grid">
          {metrics.map((metric) => (
            <article key={metric.name}>
              <div>
                <span className="metric-pulse" aria-hidden="true" />
                <small>等待基线实验</small>
              </div>
              <h3>{metric.name}</h3>
              <p>{metric.definition}</p>
              <strong>{metric.question}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="updates-section">
        <div className="section-heading">
          <div>
            <p className="section-label">05 · CHANGE LOG</p>
            <h2>最近进入知识系统的内容</h2>
          </div>
          <Link className="inline-link" href="/search">
            搜索全部内容 <span aria-hidden="true">⌕</span>
          </Link>
        </div>
        <div className="update-list">
          {updates.map((record) => (
            <Link href={record.meta.slug} key={record.meta.id}>
              <time>{record.meta.updated_at}</time>
              <span>{record.meta.id}</span>
              <strong>{record.meta.title}</strong>
              <StatusBadge status={record.meta.status} compact />
              <i aria-hidden="true">→</i>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
