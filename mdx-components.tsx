import type { MDXComponents } from "mdx/types";
import {
  Callout,
  Formula,
  LearningStatus,
  Mermaid,
  Misconception,
  VersionBadge,
} from "@/components/content/ContentComponents";

export const mdxComponents: MDXComponents = {
  Callout,
  Formula,
  LearningStatus,
  Mermaid,
  Misconception,
  VersionBadge,
  table: (props) => (
    <div className="table-scroll">
      <table {...props} />
    </div>
  ),
};

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...mdxComponents, ...components };
}
