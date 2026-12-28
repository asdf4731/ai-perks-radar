"use strict";

const AUDIENCE_LABELS = {
  maintainer: "开源维护者",
  student: "学生",
  new_user: "新用户",
  developer: "开发者",
};

const GROUPS = ["生图", "生视频", "代码与Token", "配音与语音", "Agent与办公", "其他"];
const GROUP_ICONS = { "生图": "🖼️", "生视频": "🎬", "代码与Token": "💻", "配音与语音": "🎙️", "Agent与办公": "🤖", "其他": "🧩" };
const state = { offers: [], audience: "all", group: "all" };
const $ = (sel) => document.querySelector(sel);

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

function deadlineInfo(offer, now) {
  if (!offer.deadline) return { label: "长期 / 无截止日期", urgent: false, expired: false, ts: Infinity };
  const ts = Date.parse(offer.deadline);
  const diff = ts - now;
  const dateStr = new Date(ts).toLocaleDateString("zh-CN", { year: "numeric", month: "numeric", day: "numeric" });
  if (diff < 0) return { label: `已截止（${dateStr}）`, urgent: false, expired: true, ts };
  const days = Math.ceil(diff / 86400000);
  if (days <= 3) return { label: `⏰ 还剩 ${days} 天截止（${dateStr}）`, urgent: true, expired: false, ts };
  return { label: `${dateStr} 截止（还剩 ${days} 天）`, urgent: false, expired: false, ts };
}

function cardHtml(offer, now) {
  const d = deadlineInfo(offer, now);
  const audiences = (offer.audience || []).map((a) => `<span class="badge">${esc(AUDIENCE_LABELS[a] || a)}</span>`).join("");
  const cardText = offer.card_required === true ? "需要绑卡" : offer.card_required === false ? "不绑卡" : "绑卡情况见官方";
  return `<article class="card${d.expired ? " expired" : ""}">
    <div class="badges">
      <span class="badge group-badge">${esc(GROUP_ICONS[offer.group] || "")} ${esc(offer.group || "其他")}</span><span class="badge">${esc(offer.category)}</span>${audiences}
      <span class="badge ${d.urgent ? "urgent" : d.expired ? "expired-badge" : ""}">${esc(d.label)}</span>
    </div>
    <h3>${esc(offer.name)}</h3>
    <div class="provider">${esc(offer.provider)}</div>
    <p class="value">${esc(offer.value)}</p>
    <p>${esc(offer.description)}</p>
    <dl>
      <dt>资格</dt><dd>${esc(offer.eligibility)}</dd>
      <dt>地区</dt><dd>${esc(offer.region)}</dd>
      <dt>绑卡</dt><dd>${esc(cardText)}</dd>
    </dl>
    ${offer.notes ? `<p class="notes">${esc(offer.notes)}</p>` : ""}
    <div class="official-url">官方网址：<a href="${esc(offer.url)}" target="_blank" rel="noopener noreferrer">${esc(offer.url)}</a></div>
    <div class="foot">
      <a class="btn" href="${esc(offer.url)}" target="_blank" rel="noopener noreferrer">去官网领取 →</a>
      <span class="verified">核实于 ${esc(offer.verified_at)}</span>
    </div>
  </article>`;
}

function render() {
  const now = Date.now();
  const q = $("#search").value.trim().toLowerCase();
  const noCard = $("#no-card").checked;
  const notExpired = $("#not-expired").checked;
  const sort = $("#sort").value;

  let list = state.offers.filter((o) => {
    if (state.group !== "all" && (o.group || "其他") !== state.group) return false;
    if (state.audience !== "all" && !(o.audience || []).includes(state.audience)) return false;
    if (noCard && o.card_required !== false) return false;
    if (notExpired && deadlineInfo(o, now).expired) return false;
    if (q) {
      const hay = [o.name, o.provider, o.category, o.group, o.description, o.value, o.url].join(" ").toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  list.sort((a, b) => {
    if (sort === "verified") return String(b.verified_at).localeCompare(String(a.verified_at));
    if (sort === "name") return a.name.localeCompare(b.name, "zh-CN");
    return deadlineInfo(a, now).ts - deadlineInfo(b, now).ts;
  });

  const sections = GROUPS
    .map((g) => ({ g, items: list.filter((o) => (o.group || "其他") === g) }))
    .filter(({ items }) => items.length > 0)
    .map(({ g, items }) => `<section class="group-section" id="group-${esc(g)}">
      <h2 class="group-title">${esc(GROUP_ICONS[g] || "")} ${esc(g)} <span class="group-count">${items.length} 条</span></h2>
      <div class="cards">${items.map((o) => cardHtml(o, now)).join("")}</div>
    </section>`)
    .join("");
  $("#groups").innerHTML = sections;
  $("#empty").hidden = list.length > 0;
  $("#count").textContent = `共 ${list.length} 条活动（数据更新于 ${state.updatedAt || "未知"}）`;
}

async function load() {
  try {
    const res = await fetch("data/offers.json");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    state.offers = data.offers || [];
    state.updatedAt = data.updated_at;
    $("#meta").textContent = `已收录 ${state.offers.length} 条活动 · 数据更新于 ${data.updated_at}`;
    const counts = {};
    for (const o of state.offers) counts[o.group || "其他"] = (counts[o.group || "其他"] || 0) + 1;
    $("#group-chips").innerHTML =
      `<button data-group="all" class="chip active">全部 ${state.offers.length}</button>` +
      GROUPS.map((g) => `<button data-group="${esc(g)}" class="chip">${esc(GROUP_ICONS[g] || "")} ${esc(g)} ${counts[g] || 0}</button>`).join("");
    render();
  } catch (e) {
    $("#load-error").hidden = false;
    $("#meta").textContent = "数据加载失败";
  }
}

$("#search").addEventListener("input", render);
$("#no-card").addEventListener("change", render);
$("#not-expired").addEventListener("change", render);
$("#sort").addEventListener("change", render);
$("#group-chips").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-group]");
  if (!btn) return;
  state.group = btn.dataset.group;
  document.querySelectorAll("#group-chips .chip").forEach((c) => c.classList.toggle("active", c === btn));
  render();
});
$("#audience-chips").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-audience]");
  if (!btn) return;
  state.audience = btn.dataset.audience;
  document.querySelectorAll("#audience-chips .chip").forEach((c) => c.classList.toggle("active", c === btn));
  render();
});

/* ---------- GitHub 仓库资格自查 ---------- */

function parseRepo(input) {
  const s = input.trim().replace(/\.git$/, "").replace(/\/$/, "");
  const m = s.match(/(?:github\.com\/)?([\w.-]+)\/([\w.-]+)$/);
  return m ? { owner: m[1], repo: m[2] } : null;
}

function daysSince(iso) {
  return Math.floor((Date.now() - Date.parse(iso)) / 86400000);
}

function assess(repo) {
  const stars = repo.stargazers_count ?? 0;
  const forks = repo.forks_count ?? 0;
  const license = repo.license && repo.license.spdx_id && repo.license.spdx_id !== "NOASSERTION"
    ? repo.license.spdx_id : null;
  const pushedDays = daysSince(repo.pushed_at);
  const ageDays = daysSince(repo.created_at);
  const isPublic = !repo.private && repo.visibility !== "private";

  const rows = [];
  const add = (plan, ok, detail) => rows.push({ plan, ok, detail });

  // 通用基础项
  const baseGaps = [];
  if (!isPublic) baseGaps.push("仓库是私有的，多数计划要求公开仓库");
  if (!license) baseGaps.push("没有可识别的开源许可证（建议加 MIT/Apache-2.0 的 LICENSE 文件）");
  if (pushedDays > 90) baseGaps.push(`最近推送在 ${pushedDays} 天前，超过 90 天活跃窗口`);
  if (stars < 100) baseGaps.push(`Star 只有 ${stars}，影响力信号偏弱`);

  add("GitHub Copilot Pro（维护者免费）",
    isPublic && stars >= 100 && pushedDays <= 90,
    "官方不公布门槛，系统自动判定；经验上需要有一定热度（Star 100+）且持续活跃的公开仓库，最终以 Copilot 设置页为准。");
  add("OpenAI Codex for Open Source",
    isPublic && !!license && stars >= 500 && pushedDays <= 90,
    "看项目使用量、生态重要性和真实维护记录；Star 不是硬门槛，但个位数 Star 且不活跃的项目很难入选。");
  add("Anthropic Claude for Open Source",
    isPublic && !!license && pushedDays <= 90 && stars >= 1000,
    "硬指标任一：500+ 依赖仓库 / 20 万+ 月下载 / 100+ 被合并外部 PR / 20+ 外部贡献者 / OpenSSF ≥0.4；另需 GitHub 账号满 2 年。本自查无法读取下载量与 PR 数据，Star 仅作粗略参考。");
  add("Qoder Developer Pass Ultra",
    isPublic && !!license && pushedDays <= 90 && stars >= 1000,
    "任一：维护仓库合计 1,000+ Star / 100+ 依赖仓库 / 5 万+ 月下载 / 20+ 被合并外部 PR；另需 GitHub 账号满 2 年。");
  add("JetBrains 开源许可证",
    isPublic && !!license && ageDays >= 90 && pushedDays <= 90,
    "需要活跃、有生态影响力的非商业项目，逐个审核；个人非商业使用可直接用免费版 IDE。");
  add("CodeRabbit / Greptile 开源免费评审",
    isPublic,
    "公开仓库即可用（Greptile 需 OSI 许可证并申请）；这是新项目最容易先拿到的福利。");
  add("1Password / Sentry / Cloudflare 开源计划",
    isPublic && !!license && ageDays >= 30,
    "门槛相对低：公开仓库 + 开源许可证 + 项目有一定历史即可申请，适合早期项目先攒权益。");

  return { stars, forks, license, pushedDays, ageDays, isPublic, baseGaps, rows };
}

$("#repo-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const out = $("#repo-result");
  const parsed = parseRepo($("#repo-input").value);
  if (!parsed) {
    out.innerHTML = `<p class="gap">格式不对，请输入 owner/repo 或完整的 GitHub 仓库链接。</p>`;
    return;
  }
  out.innerHTML = "<p>查询中…</p>";
  let res;
  try {
    res = await fetch(`https://api.github.com/repos/${encodeURIComponent(parsed.owner)}/${encodeURIComponent(parsed.repo)}`, {
      headers: { Accept: "application/vnd.github+json" },
    });
  } catch {
    out.innerHTML = `<p class="gap">网络请求失败，请检查网络后重试。</p>`;
    return;
  }
  if (res.status === 404) {
    out.innerHTML = `<p class="gap">找不到这个仓库（404）：可能不存在、已改名，或是私有仓库（公开 API 看不到私有仓库）。</p>`;
    return;
  }
  if (res.status === 403 || res.status === 429) {
    out.innerHTML = `<p class="gap">GitHub API 限流了（未登录每小时 60 次），请过一会儿再试。</p>`;
    return;
  }
  if (!res.ok) {
    out.innerHTML = `<p class="gap">查询失败（HTTP ${res.status}），请稍后重试。</p>`;
    return;
  }
  const repo = await res.json();
  const a = assess(repo);
  const gaps = a.baseGaps.length
    ? `<p><strong>先补这些短板：</strong></p><ul>${a.baseGaps.map((g) => `<li class="gap">${esc(g)}</li>`).join("")}</ul>`
    : `<p class="ok">基础项（公开、许可证、活跃度、Star）看起来不错。</p>`;
  out.innerHTML = `
    <p><strong>${esc(repo.full_name)}</strong> · ${a.isPublic ? "公开" : "私有"} · ⭐ ${a.stars} · Fork ${a.forks} ·
    许可证 ${esc(a.license || "无")} · 最近推送 ${a.pushedDays} 天前 · 仓库年龄 ${a.ageDays} 天</p>
    ${gaps}
    <table><thead><tr><th>计划</th><th>粗略判断</th><th>说明</th></tr></thead>
    <tbody>${a.rows.map((r) => `<tr><td>${esc(r.plan)}</td><td class="${r.ok ? "ok" : "gap"}">${r.ok ? "可以试试" : "还差一些"}</td><td>${esc(r.detail)}</td></tr>`).join("")}</tbody></table>
    <p class="notes">启发式估算，不构成资格承诺；申请前请阅读各计划官方条款。</p>`;
});

load();
