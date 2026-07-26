"use client";

import { useEffect, useId, useState } from "react";

export function Mermaid({
  chart,
  description,
}: {
  chart: string;
  description: string;
}) {
  const rawId = useId();
  const [svg, setSvg] = useState("");
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const id = `mermaid-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

    import("mermaid")
      .then(async ({ default: mermaid }) => {
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          themeVariables: {
            primaryColor: "#eef3fb",
            primaryTextColor: "#1f2937",
            primaryBorderColor: "#7290bd",
            lineColor: "#76808f",
            secondaryColor: "#fbf7ed",
            tertiaryColor: "#f7f5ef",
            fontFamily:
              'ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace',
          },
        });
        const result = await mermaid.render(id, chart);
        if (active) setSvg(result.svg);
      })
      .catch(() => {
        if (active) setFailed(true);
      });

    return () => {
      active = false;
    };
  }, [chart, rawId]);

  return (
    <figure className="diagram-card">
      {svg && !failed ? (
        <div
          className="mermaid-output"
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      ) : (
        <pre className="diagram-fallback" aria-hidden="true">
          {chart}
        </pre>
      )}
      <figcaption>{description}</figcaption>
    </figure>
  );
}
