# LLM Serving Handbook

一个围绕完整请求链路组织的 LLM Serving 工程知识库：

```text
Client → Gateway → Admission → Queue → Router
→ Scheduler → KV Cache → GPU
```

首周纵向切片包含首页、12 周学习路线、项目架构、实验档案、术语索引、
本地全文搜索，以及 KV Cache、Prefill、Decode、SSE、Cancellation 和
Token Budget 内容。

## 本地运行

需要 Node.js `>=22.13.0`。

```bash
npm ci
npm run dev
```

## 内容工作流

内容位于 `content/`，使用 MDX 和统一 Frontmatter。新增或修改内容后：

```bash
npm run validate:content
npm run generate:content
```

校验会检查 Schema、ID/Slug 唯一性、Relation 和 `[[双向链接]]`。构建时
会生成正文搜索索引、页内目录和反向引用所需的数据。

双向链接支持：

```text
[[KV Cache]]
[[Token Budget|KB-SRV-003]]
```

目标解析顺序为 ID、精确标题、Alias；无法解析的目标会阻止构建。

## 验证

```bash
npm run lint
npm test
```

测试覆盖内容模型、链接解析、中文与英文搜索、主要路由、404、Metadata
以及社交分享卡片。实验数据未接入前必须保留 `PLANNED` 或 `DRAFT` 状态，
不得用示例数字代替真实指标。
