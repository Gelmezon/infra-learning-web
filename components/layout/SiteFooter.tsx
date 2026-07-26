import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <div className="brand footer-brand">
          <span className="brand-mark" aria-hidden="true">
            L/
          </span>
          <span>
            <strong>LLM Serving Handbook</strong>
            <small>原理 → 指标 → 实验 → 代码 → 决策 → 故障</small>
          </span>
        </div>
        <p>一个持续学习、复现与展示大模型推理 Infra 的工程知识系统。</p>
      </div>
      <nav aria-label="页脚导航">
        <Link href="/roadmap">学习路线</Link>
        <Link href="/project/architecture">系统架构</Link>
        <Link href="/labs">实验室</Link>
        <Link href="/search">搜索</Link>
      </nav>
      <p className="footer-note">
        版本敏感内容必须标注验证日期；缺失指标不会被解释为零。
      </p>
    </footer>
  );
}
