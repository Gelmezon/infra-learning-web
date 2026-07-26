import type { ReactNode } from "react";
import { Mermaid } from "./Mermaid";

export function Callout({
  type = "note",
  title,
  children,
}: {
  type?: "note" | "warning" | "tradeoff";
  title: string;
  children: ReactNode;
}) {
  return (
    <aside className={`callout callout-${type}`}>
      <strong>{title}</strong>
      <div>{children}</div>
    </aside>
  );
}

export function Misconception({
  children,
  correction,
}: {
  children: ReactNode;
  correction: ReactNode;
}) {
  return (
    <aside className="misconception">
      <div>
        <span aria-hidden="true">×</span>
        <strong>常见误区</strong>
        <p>{children}</p>
      </div>
      <div>
        <span aria-hidden="true">→</span>
        <strong>工程判断</strong>
        <p>{correction}</p>
      </div>
    </aside>
  );
}

export function Formula({
  children,
  caption,
}: {
  children: ReactNode;
  caption?: string;
}) {
  return (
    <figure className="formula">
      <code>{children}</code>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function VersionBadge({
  label = "验证环境",
  value,
}: {
  label?: string;
  value: string;
}) {
  return (
    <span className="version-badge">
      <span>{label}</span>
      <code>{value}</code>
    </span>
  );
}

export function LearningStatus({
  value,
}: {
  value:
    | "NOT_STARTED"
    | "READING"
    | "UNDERSTOOD"
    | "EXPERIMENTED"
    | "CAN_EXPLAIN";
}) {
  const labels = {
    NOT_STARTED: "未开始",
    READING: "阅读中",
    UNDERSTOOD: "已理解",
    EXPERIMENTED: "已实验",
    CAN_EXPLAIN: "可讲解",
  };
  return (
    <span className="learning-status">
      <span aria-hidden="true">◎</span>
      学习状态：{labels[value]}
    </span>
  );
}

export { Mermaid };
