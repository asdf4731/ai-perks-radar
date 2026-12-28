# 🛰️ AI 福利雷达 · ai-perks-radar

[English](README.en.md) · **在线版：https://asdf4731.github.io/ai-perks-radar/**

聚合 AI 工具的福利与扶持计划：免费订阅、送积分/额度、学生优惠、开源维护者计划、创作者计划、新 Agent 抢先注册、拉新奖励。每条都完整说明**用途**（工具是干什么的、额度能拿来做什么）和**活动内容**，并标注价值、资格、地区限制、是否绑卡、截止时间、链接与核实日期，面向各国读者。

当前收录 **222 条**（数据更新于 2026-12-28），持续更新：监控到新活动或条款变化时增补，确认过期的条目移除。

## 分组

全部活动按主用途分组发布，每条都带官方网址，点开就能去官网找活动：

| 组别 | 条数 | 内容 |
| --- | ---: | --- |
| 🖼️ 生图 | 9 | 免费图片生成、改图、写真与照片修复额度 |
| 🎬 生视频 | 39 | 免费视频生成、短剧/漫剧、数字人与创作者计划额度 |
| 💻 代码与Token | 95 | 编程工具、模型 API 与 Token 额度、大模型订阅福利 |
| 🎙️ 配音与语音 | 11 | 配音、语音转写、语音 Agent 与视频音效音乐额度 |
| 🤖 Agent与办公 | 38 | 个人/通用 Agent、办公助手与自动化工具福利 |
| 🧩 其他 | 30 | 托管容器、数据 API、翻译、3D、会员试用等 |

一条活动同时涉及多类用途时按主用途归入一组，完整用途见条目说明。在线版顶部可按组别筛选，页面按组分区呈现。

## 来源与可信度

我们不声称每条都已官方确认，而是按来源分级、如实标注：

- **官方核实**：已打开厂商官方页面/条款核对，`verified_at` 为核实日期，链接指向厂商自有域名。
- **转载口径**：来自公开帖子、聚合站或媒体转载，官方页面尚未直读确认。这类条目在 `notes` 中明确标注「转载口径，官方未确认」，数字可能不准确。
- 无论哪一级，**活动条款、资格、地区与截止时间一律以官方页面为准**；领取前请自行阅读官方条款，特别注意地区排除、绑卡与自动续费。

不收：中转站/镜像站额度、共享账号、拼车、来路不明的优惠码。

## 功能

- 🗂️ 分组发布：生图 / 生视频 / 代码与Token / 配音与语音 / Agent与办公 / 其他，顶部组别导航带条数，每张卡片明显显示官方网址
- 📋 活动卡片列表：搜索、按身份筛选（开源维护者 / 学生 / 新用户 / 开发者）、只看不绑卡、只看未过期、按截止时间排序
- ⏰ 截止倒计时徽标：3 天内截止标红提醒
- 🔍 GitHub 仓库资格自查：输入 `owner/repo`，看 Star / Fork / 许可证 / 活跃度，并粗略匹配 Copilot、Codex for Open Source、Claude for Open Source、Qoder、JetBrains 等维护者计划，指出差距
- 🤖 Agent Skill：`skills/ai-perks-radar/SKILL.md`，装进你的 AI Agent，问一句「最近有什么 AI 羊毛」就能查本仓库数据
- 🌗 深色模式跟随系统，移动端可用，纯静态零构建，可直接部署 GitHub Pages

## 本地运行

```bash
git clone https://github.com/asdf4731/ai-perks-radar.git
cd ai-perks-radar
python3 -m http.server 8000
# 打开 http://localhost:8000
```

> 注意：不要直接双击 `index.html`（file:// 协议下浏览器会拦截读取 `data/offers.json`），请用上面的静态服务器方式。

校验数据：

```bash
node scripts/validate.mjs
```

校验会检查字段完整性并给出质量警告（如描述过短、转载条目未标注来源等级、绑卡/截止未知条数），警告不阻断，错误才失败。

## 数据格式

活动数据在 [`data/offers.json`](data/offers.json)，结构为 `{ "updated_at": "YYYY-MM-DD", "offers": [ ... ] }`，每条活动字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 唯一标识，kebab-case |
| `name` | string | 活动名称 |
| `provider` | string | 厂商 |
| `category` | string | 分类，如「开源维护者计划」「学生优惠」 |
| `group` | string | 主用途分组：`生图` / `生视频` / `代码与Token` / `配音与语音` / `Agent与办公` / `其他` |
| `audience` | string[] | 适用身份：`maintainer` / `student` / `new_user` / `developer` |
| `value` | string | 价值描述，如「6 个月 ChatGPT Pro」 |
| `description` | string | 完整用途说明：工具干什么、额度能做什么、活动内容 |
| `eligibility` | string | 资格要求 |
| `region` | string | 地区限制（如实写清排除地区，不替读者判断） |
| `card_required` | boolean \| null | 是否需要绑卡；不确定填 `null` 并在 notes 说明 |
| `deadline` | string \| null | ISO 时间（如 `2026-12-31T23:59:59Z`）；长期/不明填 `null` 并在 notes 说明 |
| `url` | string | 官方网址：厂商自有域名链接，优先官方活动页，卡片上完整显示 |
| `verified_at` | string | 核实日期 `YYYY-MM-DD` |
| `notes` | string | 注意事项与来源等级：自动续费、过期规则、名额上限、转载标注等 |

## 如何贡献

发现新活动、条款变化或过期信息？欢迎提 PR 或开 Issue，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。原则：

1. 链接必须是厂商自有域名，优先官方活动页，不要贴带个人邀请码/返佣参数的链接。
2. 官方核实过的写明核实日期；只是转载消息的，在 `notes` 标注「转载口径，官方未确认」并注明来源与日期。
3. 地区、资格、绑卡、截止如实填写，不确定的填 `null` 并说明，不要猜。
4. 改完跑 `node scripts/validate.mjs`，更新顶层 `updated_at`。

## 免责声明

本项目只做信息聚合与整理，不保证任何活动的可用性、资格判定或奖励发放。活动条款、地区限制和截止时间随时可能变更，领取/订阅前请务必阅读官方条款，特别注意地区排除、绑卡与自动续费。资格自查为启发式估算，不构成任何承诺。

## License

[MIT](LICENSE)
