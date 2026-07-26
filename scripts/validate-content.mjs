import { loadContent, validateRecords } from "./content-utils.mjs";

const { records, errors } = validateRecords(loadContent());

if (errors.length > 0) {
  console.error(`内容校验失败（${errors.length} 项）：`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`内容校验通过：${records.length} 个实体，内部关系均可解析。`);
