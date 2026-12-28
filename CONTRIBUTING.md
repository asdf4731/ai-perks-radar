# 贡献指南

感谢你帮 AI 福利雷达补充活动！这个项目的可信度来自一条原则：

> **官方核实优先，转载如实标注。** 链接必须是厂商自有域名；官方页面核实过的写明核实日期，只是转载消息的在 `notes` 标注「转载口径，官方未确认」并注明来源与日期。资格、地区、绑卡、截止时间一律以官方页面/条款为准。

不收：中转站/镜像站额度、共享账号、拼车、来路不明的优惠码、需要绕过地区限制才能领的活动。

## 提 PR 增加/更新活动

1. Fork 本仓库，修改 `data/offers.json`，在 `offers` 数组里加一条（或更新已有条目）。
2. 更新顶层 `updated_at` 为今天的日期。
3. 本地校验：`node scripts/validate.mjs`，必须通过。
4. 提 PR，说明来源等级：官方核实的写核实日期并贴官方链接；转载的注明来源与日期。不要贴带个人邀请码/返佣参数的链接。

## 数据字段规范

每条活动必须包含以下字段（格式见 README「数据格式」）：

`id`、`name`、`provider`、`category`、`audience`、`value`、`description`、`eligibility`、`region`、`card_required`、`deadline`、`url`、`verified_at`、`notes`

填写要求：

- `id`：kebab-case，全局唯一，如 `kiro-holiday-10000`。
- `audience`：只能用 `maintainer` / `student` / `new_user` / `developer`。
- `region`：务必写清排除地区（如「排除居住在大陆、香港的人」），不要只写「全球」了事——先确认官方条款。
- `card_required`：确定要绑卡填 `true`，确定不用填 `false`，不确定填 `null` 并在 `notes` 说明，不要猜。
- `deadline`：ISO 时间字符串；长期计划或官方未公布截止填 `null`，并在 `notes` 写明。
- `verified_at`：你实际打开官方页面核实的日期。
- `notes`：写清自动续费、积分过期、名额上限、审核方式等容易踩坑的点。

## 报告过期/错误信息

开 Issue 说明哪条活动过期或写错了，附官方页面链接即可。也可以直接提 PR 修正，并更新 `verified_at`。
