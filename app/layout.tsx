import type { Metadata } from "next";
import { headers } from "next/headers";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getSearchRecords } from "@/lib/content/registry";
import { siteDescription } from "@/lib/site";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const rawHost = (
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000"
  )
    .split(",")[0]
    .trim();
  const host = /^[a-zA-Z0-9.-]+(?::\d+)?$/.test(rawHost)
    ? rawHost
    : "localhost:3000";
  const forwardedProtocol = requestHeaders.get("x-forwarded-proto");
  const protocol =
    forwardedProtocol === "http" || forwardedProtocol === "https"
      ? forwardedProtocol
      : host.startsWith("localhost")
        ? "http"
        : "https";
  const origin = `${protocol}://${host}`;
  const imageUrl = `${origin}/og.png`;

  return {
    metadataBase: new URL(origin),
    title: {
      default: "LLM Serving Handbook",
      template: "%s · LLM Serving Handbook",
    },
    description: siteDescription,
    applicationName: "LLM Serving Handbook",
    keywords: [
      "LLM Serving",
      "vLLM",
      "KV Cache",
      "推理系统",
      "大模型基础设施",
    ],
    openGraph: {
      title: "LLM Serving Handbook",
      description: siteDescription,
      type: "website",
      locale: "zh_CN",
      siteName: "LLM Serving Handbook",
      images: [{ url: imageUrl, width: 1728, height: 909 }],
    },
    twitter: {
      card: "summary_large_image",
      title: "LLM Serving Handbook",
      description: siteDescription,
      images: [imageUrl],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const searchRecords = getSearchRecords();
  return (
    <html lang="zh-CN">
      <body>
        <SiteHeader records={searchRecords} />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
