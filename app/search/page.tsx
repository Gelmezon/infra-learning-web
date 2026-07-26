import type { Metadata } from "next";
import { SearchInterface } from "@/components/search/SearchInterface";
import { getSearchRecords } from "@/lib/content/registry";

export const metadata: Metadata = {
  title: "搜索",
  description: "搜索 LLM Serving Handbook 的术语、参数、指标与实验 ID。",
};

export default function SearchPage() {
  return (
    <main className="system-page search-page" id="main-content">
      <header className="system-hero">
        <div>
          <p className="section-label">SEARCH · LOCAL INDEX</p>
          <h1>从参数、指标或错误现象出发</h1>
        </div>
        <p>
          搜索索引随内容构建生成，不依赖外部服务；标题、Alias 和实体 ID
          的优先级高于正文。
        </p>
      </header>
      <SearchInterface records={getSearchRecords()} />
    </main>
  );
}
