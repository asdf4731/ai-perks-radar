# 🛰️ AI 福利雷达 · ai-perks-radar

只聚合**官方** AI 工具福利与扶持计划：免费订阅、送积分、学生优惠、开源维护者计划、新 Agent 抢先注册、拉新奖励。

每条活动都标注：价值、资格、地区限制、是否绑卡、截止倒计时、官方链接、核实日期。差异化在于**官方来源核实 + 资格自查 + Agent Skill**，不收中转站、共享账号和来路不明的「免费额度」。

> 截图占位：发布前把首页截图放到 `docs/screenshot.png` 并在这里引用：`![截图](docs/screenshot.png)`

## 功能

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

## 数据格式

活动数据在 [`data/offers.json`](data/offers.json)，结构为 `{ "updated_at": "YYYY-MM-DD", "offers": [ ... ] }`，每条活动字段：

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| `id` | string | 唯一标识，kebab-case |
| `name` | string | 活动名称 |
| `provider` | string | 厂商 |
| `category` | string | 分类，如「开源维护者计划」「学生优惠」 |
| `audience` | string[] | 适用身份：`maintainer` / `student` / `new_user` / `developer` |
| `value` | string | 价值描述，如「6 个月 ChatGPT Pro」 |
| `description` | string | 一句话说明 |
| `eligibility` | string | 资格要求 |
| `region` | string | 地区限制（务必写清排除地区） |
| `card_required` | boolean \| null | 是否需要绑卡；不确定填 `null` |
| `deadline` | string \| null | ISO 时间（如 `2026-12-31T23:59:59Z`）；长期/不明填 `null` 并在 notes 说明 |
| `url` | string | **官方链接**（厂商自有域名） |
| `verified_at` | string | 核实日期 `YYYY-MM-DD` |
| `notes` | string | 注意事项：自动续费、过期规则、名额上限等 |

## 如何贡献

发现新的官方活动，或某条活动条款变了？欢迎提 PR，详见 [CONTRIBUTING.md](CONTRIBUTING.md)。原则只有一条：**只收官方活动，链接必须是厂商自有域名，条款以官方页面为准。**

## 免责声明

本项目只做信息聚合与整理，不保证任何活动的可用性、资格判定或奖励发放。活动条款、地区限制和截止时间随时可能变更，领取/订阅前请务必阅读官方条款，特别注意地区排除、绑卡与自动续费。资格自查为启发式估算，不构成任何承诺。

## License

[MIT](LICENSE)
