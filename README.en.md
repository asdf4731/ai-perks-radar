# 🛰️ AI Perks Radar · ai-perks-radar

[中文](README.md) · **Live site: https://asdf4731.github.io/ai-perks-radar/**

A curated index of AI tool perks and support programs: free subscriptions, free credits, student discounts, open-source maintainer programs, creator programs, early-access/waitlist launches, and referral rewards. Every entry explains **what the tool does and what the credits can be used for**, plus the offer details, eligibility, regional restrictions, whether a payment card is required, the deadline, a link, and the date it was last checked — written for readers in any country.

Currently **222 offers** (data updated 2026-12-28), updated continuously: new offers and term changes are added as they are found, and confirmed-expired entries are removed.

## Groups

All offers are published grouped by primary use, and every entry carries its official URL so you can go straight to the vendor's site:

| Group | Count | Contents |
| --- | ---: | --- |
| 🖼️ 生图 (Image generation) | 9 | Free image generation, editing, portraits, photo restoration |
| 🎬 生视频 (Video generation) | 39 | Free video generation, short drama/anime, digital humans, creator programs |
| 💻 代码与Token (Code & tokens) | 95 | Coding tools, model APIs and token credits, LLM subscription perks |
| 🎙️ 配音与语音 (Voice & audio) | 11 | TTS, transcription, voice agents, video sound/music |
| 🤖 Agent与办公 (Agents & office) | 38 | Personal/general agents, office assistants, automation tools |
| 🧩 其他 (Other) | 30 | Hosting/containers, data APIs, translation, 3D, membership trials |

Offers spanning multiple uses are filed under their primary use; see each entry for the full description. The live site has group navigation with counts at the top and renders one section per group.

## Sources and trust levels

We do not claim every entry is officially confirmed. Sources are graded and labelled honestly:

- **Officially verified**: checked against the vendor's official page or terms; `verified_at` is the check date and the link points to the vendor's own domain.
- **Second-hand reports**: from public posts, aggregators, or media coverage, not yet read on an official page. These entries are explicitly marked in `notes` as second-hand / not officially confirmed (转载口径，官方未确认), and their numbers may be inaccurate.
- Either way, **the official terms govern** eligibility, regions, and deadlines. Read the official terms before claiming anything, especially regional exclusions, card requirements, and auto-renewal.

Not included: reseller/mirror credits, shared accounts, group-buy schemes, or codes of unknown origin.

## Features

- 🗂️ Grouped publishing: image generation / video generation / code & tokens / voice & audio / agents & office / other, with group navigation and counts; every card prominently shows the official URL
- 📋 Offer cards with search, audience filters (maintainer / student / new user / developer), "no card required" and "not expired" toggles, and deadline sorting
- ⏰ Deadline badges, highlighted when an offer ends within 3 days
- 🔍 GitHub repo eligibility check: enter `owner/repo` to see stars, forks, license, and activity, roughly matched against maintainer programs such as Copilot, Codex for Open Source, Claude for Open Source, Qoder, and JetBrains
- 🤖 Agent Skill at `skills/ai-perks-radar/SKILL.md` — install it in your AI agent and ask "what AI perks are available?" to query this dataset
- 🌗 Dark mode follows your system, mobile-friendly, pure static site with no build step, deployable to GitHub Pages as-is

## Run locally

```bash
git clone https://github.com/asdf4731/ai-perks-radar.git
cd ai-perks-radar
python3 -m http.server 8000
# open http://localhost:8000
```

> Note: don't open `index.html` via file:// — browsers block reading `data/offers.json` that way. Use the static server above.

Validate the data:

```bash
node scripts/validate.mjs
```

Validation checks field completeness and prints quality warnings (short descriptions, second-hand entries missing a source label, counts of unknown card/deadline fields). Warnings don't fail the build; errors do.

## Data format

Offers live in [`data/offers.json`](data/offers.json) as `{ "updated_at": "YYYY-MM-DD", "offers": [ ... ] }`. Each offer has:

| Field | Type | Description |
| --- | --- | --- |
| `id` | string | Unique kebab-case identifier |
| `name` | string | Offer name |
| `provider` | string | Vendor |
| `category` | string | Category, e.g. open-source maintainer program, student discount |
| `group` | string | Primary-use group: `生图` / `生视频` / `代码与Token` / `配音与语音` / `Agent与办公` / `其他` |
| `audience` | string[] | `maintainer` / `student` / `new_user` / `developer` |
| `value` | string | Value summary, e.g. "6 months of ChatGPT Pro" |
| `description` | string | Full explanation: what the tool does, what credits are for, offer details |
| `eligibility` | string | Eligibility requirements |
| `region` | string | Regional restrictions, stated factually (including exclusions) |
| `card_required` | boolean \| null | Whether a payment card is required; `null` if unknown, explained in notes |
| `deadline` | string \| null | ISO timestamp, or `null` for ongoing/unknown, explained in notes |
| `url` | string | Official URL on the vendor-owned domain, official offer page preferred, shown in full on each card |
| `verified_at` | string | Date last checked, `YYYY-MM-DD` |
| `notes` | string | Caveats and source level: auto-renewal, expiry rules, caps, second-hand labels |

## Contributing

Found a new offer, changed terms, or an expired entry? PRs and issues are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Ground rules:

1. Links must be on the vendor's own domain, official offer page preferred. No personal invite or affiliate links.
2. If you verified it on an official page, state the date. If it is a second-hand report, label it as such in `notes` with source and date.
3. Fill in region, eligibility, card, and deadline factually. Use `null` plus an explanation when unknown — don't guess.
4. Run `node scripts/validate.mjs` and update the top-level `updated_at`.

## Disclaimer

This project aggregates and organizes public information only. It does not guarantee any offer's availability, eligibility outcome, or reward payout. Terms, regional restrictions, and deadlines can change at any time; read the official terms before claiming or subscribing, especially regional exclusions, card requirements, and auto-renewal. The repo eligibility check is a heuristic estimate, not a promise.

## License

[MIT](LICENSE)
