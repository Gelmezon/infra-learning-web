"use client";

import { useEffect, useState } from "react";
import type { SearchRecord } from "@/lib/content/types";
import { SearchInterface } from "./SearchInterface";

export function GlobalSearch({ records }: { records: SearchRecord[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "/" && !isTyping) {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <button
        className="global-search-button"
        type="button"
        onClick={() => setOpen(true)}
        aria-label="打开全站搜索"
      >
        <span aria-hidden="true">⌕</span>
        <span>搜索</span>
        <kbd>⌘ K</kbd>
      </button>
      {open ? (
        <div
          className="search-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="全站搜索"
        >
          <button
            className="search-backdrop"
            aria-label="关闭搜索"
            onClick={() => setOpen(false)}
            type="button"
          />
          <div className="search-modal">
            <div className="search-modal-heading">
              <div>
                <span className="section-label">SEARCH INDEX</span>
                <strong>在工程链路中定位问题</strong>
              </div>
              <button type="button" onClick={() => setOpen(false)}>
                关闭 <kbd>Esc</kbd>
              </button>
            </div>
            <SearchInterface
              records={records}
              compact
              onNavigate={() => setOpen(false)}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
