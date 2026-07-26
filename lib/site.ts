export type Section = {
  slug: string;
  label: string;
  shortLabel: string;
  description: string;
  state: "ACTIVE" | "PLANNED";
};

export const sections: Section[] = [
  {
    slug: "roadmap",
    label: "学习路线",
    shortLabel: "路线",
    description: "按 12 周工程路线组织知识、实现与验收题。",
    state: "ACTIVE",
  },
  {
    slug: "fundamentals",
    label: "基础原理",
    shortLabel: "原理",
    description: "从显存、Attention 到 Prefill 与 Decode。",
    state: "ACTIVE",
  },
  {
    slug: "engines",
    label: "推理引擎",
    shortLabel: "引擎",
    description: "调度、连续批处理、Paged KV Cache 与抢占。",
    state: "PLANNED",
  },
  {
    slug: "serving",
    label: "Serving 系统",
    shortLabel: "Serving",
    description: "流式协议、取消、准入、队列、预算与路由。",
    state: "ACTIVE",
  },
  {
    slug: "observability",
    label: "可观测性",
    shortLabel: "观测",
    description: "指标、追踪、日志、仪表盘与 SLO。",
    state: "PLANNED",
  },
  {
    slug: "labs",
    label: "实验室",
    shortLabel: "实验",
    description: "把假设、环境、Workload、原始数据与结论连起来。",
    state: "ACTIVE",
  },
  {
    slug: "runbooks",
    label: "故障手册",
    shortLabel: "Runbook",
    description: "按症状组织的排查树、缓解动作和验证步骤。",
    state: "PLANNED",
  },
  {
    slug: "distributed",
    label: "分布式推理",
    shortLabel: "分布式",
    description: "单机多卡、多节点通信、MoE 与编排。",
    state: "PLANNED",
  },
  {
    slug: "project",
    label: "项目档案",
    shortLabel: "项目",
    description: "架构、ADR、假设、周报与最终工程报告。",
    state: "ACTIVE",
  },
  {
    slug: "glossary",
    label: "术语索引",
    shortLabel: "术语",
    description: "按系统层级和工程影响查找核心术语。",
    state: "ACTIVE",
  },
  {
    slug: "resources",
    label: "资料库",
    shortLabel: "资料",
    description: "官方文档、论文、仓库、工具与数据集。",
    state: "PLANNED",
  },
];

export const requestPath = [
  { label: "Client", caption: "请求与取消", href: "/serving/sse" },
  { label: "Gateway", caption: "协议与边界", href: "/serving/cancellation" },
  { label: "Admission", caption: "准入", href: "/serving/token-budget" },
  { label: "Queue", caption: "等待时间", href: "/observability" },
  { label: "Router", caption: "后端选择", href: "/serving" },
  { label: "Scheduler", caption: "批处理", href: "/engines" },
  { label: "KV Cache", caption: "显存状态", href: "/fundamentals/kv-cache" },
  { label: "GPU", caption: "计算与带宽", href: "/fundamentals" },
];

export const roadmapPhases = [
  { id: "Phase 0", title: "推理基础", output: "显存、权重、KV Cache" },
  { id: "M1", title: "协议闭环", output: "SSE、取消、超时" },
  { id: "M2", title: "可观测性", output: "指标、Trace、日志" },
  { id: "M2.5", title: "vLLM 基线", output: "配置与基线实验" },
  { id: "M3a", title: "准入与队列", output: "Deadline-aware Admission" },
  { id: "M3b", title: "Token Budget", output: "预算策略对照" },
  { id: "M4", title: "多后端路由", output: "路由与 Workload" },
  { id: "M4.5", title: "故障演练", output: "Runbook 与故障报告" },
  { id: "M3c", title: "反馈控制", output: "Control Loop 报告" },
];

export const siteDescription =
  "从 Java 后端到大模型推理 Infra：用代码、指标和实验理解一次请求如何抵达 GPU。";
