#!/usr/bin/env node
// 校验 data/offers.json：字段完整、URL 合法、id 不重复、deadline 格式、audience 合法。
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const path = join(root, "data", "offers.json");

const REQUIRED = ["id", "name", "provider", "category", "audience", "value",
  "description", "eligibility", "region", "card_required", "deadline", "group",
  "url", "verified_at", "notes"];
const AUDIENCES = new Set(["maintainer", "student", "new_user", "developer"]);
const GROUPS = new Set(["生图", "生视频", "代码与Token", "配音与语音", "Agent与办公", "其他"]);

let data;
try {
  data = JSON.parse(readFileSync(path, "utf8"));
} catch (e) {
  console.error(`✗ data/offers.json 解析失败: ${e.message}`);
  process.exit(1);
}

const errors = [];
const warnings = [];
if (!data.updated_at || !/^\d{4}-\d{2}-\d{2}$/.test(data.updated_at)) {
  errors.push("updated_at 缺失或格式不对（应为 YYYY-MM-DD）");
}
if (!Array.isArray(data.offers) || data.offers.length === 0) {
  errors.push("offers 必须是非空数组");
}

const seen = new Set();
for (const [i, o] of (data.offers || []).entries()) {
  const tag = o && o.id ? o.id : `#${i}`;
  for (const field of REQUIRED) {
    if (!(field in o)) errors.push(`[${tag}] 缺少字段 ${field}`);
  }
  if (!o.id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(o.id)) {
    errors.push(`[${tag}] id 必须是 kebab-case`);
  } else if (seen.has(o.id)) {
    errors.push(`[${tag}] id 重复`);
  } else {
    seen.add(o.id);
  }
  for (const f of ["name", "provider", "category", "value", "description", "eligibility", "region", "notes"]) {
    if (typeof o[f] !== "string" || !o[f].trim()) errors.push(`[${tag}] ${f} 必须是非空字符串`);
  }
  if (!Array.isArray(o.audience) || o.audience.length === 0) {
    errors.push(`[${tag}] audience 必须是非空数组`);
  } else {
    for (const a of o.audience) {
      if (!AUDIENCES.has(a)) errors.push(`[${tag}] audience 含非法值: ${a}`);
    }
  }
  if (!GROUPS.has(o.group)) errors.push(`[${tag}] group 必须是 生图/生视频/代码与Token/配音与语音/Agent与办公/其他 之一，当前: ${o.group}`);
  if (!(o.card_required === true || o.card_required === false || o.card_required === null)) {
    errors.push(`[${tag}] card_required 必须是 true / false / null`);
  }
  if (o.deadline !== null) {
    if (typeof o.deadline !== "string" || Number.isNaN(Date.parse(o.deadline))) {
      errors.push(`[${tag}] deadline 必须是合法 ISO 时间或 null`);
    }
  }
  try {
    const u = new URL(o.url);
    if (u.protocol !== "https:") errors.push(`[${tag}] url 必须是 https`);
  } catch {
    errors.push(`[${tag}] url 不合法: ${o.url}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(o.verified_at || "")) {
    errors.push(`[${tag}] verified_at 格式应为 YYYY-MM-DD`);
  }
  // 质量警告（不阻断）：描述应完整说明用途与活动内容
  if (typeof o.description === "string" && o.description.trim().length < 40) {
    warnings.push(`[${tag}] description 偏短（${o.description.trim().length} 字），应完整说明用途与活动内容`);
  }
  // 转载条目必须标注来源等级
  if (typeof o.notes === "string" && o.notes.includes("转载") &&
      !o.notes.includes("官方未确认") && !o.notes.includes("来源等级")) {
    warnings.push(`[${tag}] notes 含转载但未标注来源等级（应写明官方未确认）`);
  }
  // 已过期条目提醒移除或标注
  if (o.deadline && Date.parse(o.deadline) < Date.now() - 86400000) {
    warnings.push(`[${tag}] deadline 已过期（${o.deadline}），确认后应移除或标注`);
  }
}

// 未知字段统计（信息性警告，帮助跟踪数据完整度）
const offers = data.offers || [];
const unknownCard = offers.filter((o) => o.card_required === null).length;
const unknownDeadline = offers.filter((o) => o.deadline === null).length;
if (unknownCard) warnings.push(`card_required 未知 ${unknownCard}/${offers.length} 条，核实后应补齐`);
if (unknownDeadline) warnings.push(`deadline 未知/长期 ${unknownDeadline}/${offers.length} 条，notes 应说明`);

if (errors.length) {
  console.error(`✗ 校验失败，共 ${errors.length} 个问题:`);
  for (const e of errors) console.error("  - " + e);
  process.exit(1);
}
for (const w of warnings) console.warn("  ⚠ " + w);
console.log(`✓ data/offers.json 校验通过：${data.offers.length} 条活动，updated_at=${data.updated_at}（${warnings.length} 条质量警告）`);
