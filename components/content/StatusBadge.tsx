import type { ContentStatus } from "@/lib/content/types";

const labels: Record<ContentStatus, { mark: string; label: string }> = {
  DRAFT: { mark: "◇", label: "草稿" },
  REVIEW: { mark: "◐", label: "审核中" },
  VERIFIED: { mark: "●", label: "已验证" },
  STALE: { mark: "△", label: "待复核" },
  ARCHIVED: { mark: "—", label: "已归档" },
  PLANNED: { mark: "○", label: "待验证" },
  READY: { mark: "◉", label: "可执行" },
  RUNNING: { mark: "▶", label: "进行中" },
  COMPLETED: { mark: "●", label: "已完成" },
  FAILED: { mark: "×", label: "失败" },
  INVALID: { mark: "!", label: "无效实验" },
};

export function StatusBadge({
  status,
  compact = false,
}: {
  status: ContentStatus;
  compact?: boolean;
}) {
  const item = labels[status];
  return (
    <span className={`status-badge status-${status.toLowerCase()}`}>
      <span aria-hidden="true">{item.mark}</span>
      {compact ? item.label : `${item.label} · ${status}`}
    </span>
  );
}
