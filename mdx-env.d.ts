declare module "*.mdx" {
  import type { ComponentType } from "react";
  import type { ContentMeta } from "@/lib/content/types";

  export const frontmatter: ContentMeta;
  const MDXContent: ComponentType<{
    components?: Record<string, unknown>;
  }>;
  export default MDXContent;
}
