# LLM Serving Handbook

> 从 Java 后端走向大模型推理基础设施：沿着一次请求的完整链路，用机制、指标与实验理解 LLM Serving。

[![CI](https://github.com/Gelmezon/infra-learning-web/actions/workflows/ci.yml/badge.svg)](https://github.com/Gelmezon/infra-learning-web/actions/workflows/ci.yml)

![LLM Serving Handbook 分享卡](./public/og.png)

LLM Serving Handbook 是一个以简体中文为主的工程知识库。内容不是按术语孤立堆放，而是围绕真实请求链路组织：

```text
Client → Gateway → Admission → Queue → Router
       → Scheduler → KV Cache → GPU
```

项目当前交付了首周纵向切片，重点打通“内容编写、关系解析、本地搜索、自动校验、构建与部署”的完整工作流。

## 在线访问

[打开 LLM Serving Handbook](https://llm-serving-handbook.kylegordonm1fb6.chatgpt.site)

> 当前 Sites 部署采用私有访问；未获授权的访客可能无法打开。

## 已实现

- 首页、12 周学习路线、实验档案、项目架构、术语索引和全局搜索
- KV Cache、Prefill、Decode、SSE、Cancellation 五篇核心内容
- Token Budget 草稿与 `EXP-001` 计划实验
- 桌面三栏文档布局、移动端折叠导航和页内目录
- `Cmd/Ctrl + K` 全局搜索，支持中文、英文、别名和实体 ID
- MDX 统一组件：Callout、误区、版本标记、状态、公式、代码块、Mermaid 和关联内容
- `[[双向链接]]`、正向关系、反向引用与构建期搜索记录
- Frontmatter Schema、唯一性、状态、日期和内部链接校验
- GitHub Actions 持续集成与 Cloudflare Worker ESM 构建

推荐从这条路径开始浏览：

```text
首页 → 路线 → KV Cache → Token Budget → 关联实验 → 项目架构
```

## 技术栈

| 层级 | 实现 |
| --- | --- |
| 应用 | Next.js 16、React 19、TypeScript |
| 构建与运行时 | Vinext、Vite、Cloudflare Workers |
| 内容 | MDX、Frontmatter、Remark/Rehype |
| 样式 | Tailwind CSS 4、项目级 CSS 视觉系统 |
| 搜索 | FlexSearch，本地 CJK 索引 |
| 图表与代码 | Mermaid、Shiki |
| 校验与测试 | Zod、Node.js Test Runner、ESLint |

## 本地开发

环境要求：

- Node.js `>= 22.13.0`
- npm（保留仓库中的 `package-lock.json`）

```bash
git clone https://github.com/Gelmezon/infra-learning-web.git
cd infra-learning-web
npm ci
npm run dev
```

开发服务器启动前会自动校验内容并重新生成内容清单。

## 常用命令

| 命令 | 用途 |
| --- | --- |
| `npm run dev` | 启动 Vinext 开发服务器 |
| `npm run validate:content` | 校验内容 Schema、关系和 Wiki Links |
| `npm run generate:content` | 生成内容清单、搜索与引用数据 |
| `npm run lint` | 执行 ESLint |
| `npm run test:unit` | 运行内容与搜索单元测试 |
| `npm run build` | 生成 Cloudflare Worker 生产构建 |
| `npm run test:render` | 检查生产构建的主要页面与 Metadata |
| `npm test` | 依次执行内容校验、单元测试、构建和渲染测试 |

提交前建议运行：

```bash
npm run lint
npm test
```

## 内容工作流

内容保存在 [`content/`](./content)，每个 MDX 文件都使用统一 Frontmatter：

```yaml
---
id: KB-FND-001
type: knowledge
title: KV Cache
slug: /fundamentals/kv-cache
summary: KV Cache 的作用、显存成本与验证方法。
status: DRAFT
created_at: 2026-07-26
updated_at: 2026-07-26
tags:
  - inference
  - memory
aliases:
  - 键值缓存
related:
  - KB-SRV-003
---
```

必需字段包括：

```text
id, type, title, slug, summary, status,
created_at, updated_at, tags, aliases, related
```

版本敏感内容还可以声明 `verified_at`、`engine_version` 和 `request_path_node`。

### Wiki Links

正文支持按 ID、精确标题或 Alias 建立内部关系：

```md
[[KV Cache]]
[[Token Budget|KB-SRV-003]]
```

解析顺序为 `ID → 精确标题 → Alias`。重复目标、未知目标或无效关系会使内容校验失败，避免发布失效链接。

### 数据原则

没有真实实验数据时，只使用 `DRAFT`、`PLANNED` 或页面级“待同步／待验证”。缺失数据不解释为零，也不使用示例数字冒充实验结果。

## 项目结构

```text
app/                  页面与路由
components/           布局、内容和搜索组件
content/              MDX 知识与实验内容
generated/            构建期生成的内容清单
lib/content/          内容类型、注册表与 Wiki Link 解析
scripts/              内容校验和生成脚本
tests/                单元与生产页面测试
worker/               Cloudflare Worker ESM 入口
.github/workflows/    CI 配置
```

## 当前状态

这是首周纵向切片，不是完整的 12 周知识库。数据库、登录、CMS、外部搜索服务、GitHub 数据同步和真实实验数据暂未接入；相关页面会明确显示计划状态，而不是返回失效链接或展示虚假结果。

欢迎通过 Issue 或 Pull Request 补充内容、修正文档与改进工程实现。
