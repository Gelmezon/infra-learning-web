import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found" id="main-content">
      <p className="section-label">404 · ROUTE NOT FOUND</p>
      <span aria-hidden="true">∅</span>
      <h1>这条请求没有命中任何知识节点</h1>
      <p>页面可能尚未建立，或内部链接已经失效。</p>
      <div>
        <Link className="button primary" href="/">
          返回首页
        </Link>
        <Link className="button secondary" href="/search">
          搜索知识库
        </Link>
      </div>
    </main>
  );
}
