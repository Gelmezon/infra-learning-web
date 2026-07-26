import Link from "next/link";
import type { SearchRecord } from "@/lib/content/types";
import { sections } from "@/lib/site";
import { GlobalSearch } from "@/components/search/GlobalSearch";

const primary = sections.filter((item) =>
  ["roadmap", "fundamentals", "engines", "serving", "labs", "project"].includes(
    item.slug,
  ),
);
const secondary = sections.filter(
  (item) => !primary.some((candidate) => candidate.slug === item.slug),
);

export function SiteHeader({ records }: { records: SearchRecord[] }) {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        跳到主要内容
      </a>
      <div className="header-inner">
        <Link href="/" className="brand" aria-label="LLM Serving Handbook 首页">
          <span className="brand-mark" aria-hidden="true">
            L/
          </span>
          <span>
            <strong>LLM Serving</strong>
            <small>HANDBOOK</small>
          </span>
        </Link>
        <nav className="desktop-nav" aria-label="主导航">
          {primary.map((item) => (
            <Link href={`/${item.slug}`} key={item.slug}>
              {item.shortLabel}
            </Link>
          ))}
          <details>
            <summary>更多</summary>
            <div className="more-menu">
              {secondary.map((item) => (
                <Link href={`/${item.slug}`} key={item.slug}>
                  <span>{item.label}</span>
                  <small>{item.state === "ACTIVE" ? "已开放" : "规划中"}</small>
                </Link>
              ))}
            </div>
          </details>
        </nav>
        <div className="header-actions">
          <GlobalSearch records={records} />
          <details className="mobile-menu">
            <summary aria-label="打开导航">菜单</summary>
            <nav>
              {sections.map((item) => (
                <Link href={`/${item.slug}`} key={item.slug}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
