<div align="center">

# CiteLadder Skills

[![CI](https://github.com/abhij1306/CiteLadder-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/abhij1306/CiteLadder-skills/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-14532d)](LICENSE)
![Version](https://img.shields.io/badge/version-0.2.0-14532d)
![Skills](https://img.shields.io/badge/skills-16-14532d)
![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-d97757)
![Codex and ChatGPT plugin](https://img.shields.io/badge/Codex_%26_ChatGPT-plugin-10a37f)
![MCP](https://img.shields.io/badge/MCP-Keenable_%C2%B7_DataForSEO_%C2%B7_Firecrawl-555)

**Free, open-source, end-to-end SEO and AEO for your AI assistant.**

</div>

Find out what ChatGPT, Gemini, Perplexity, Claude and Google AI tell your buyers, and whether
it's true. Connect your Search Console, GA4 and server logs to see the clicks, AI referrals
and AI crawler visits behind it, page by page. Then get a plan and a client-ready report.
These are the methods behind [CiteLadder](https://citeladder.com), packaged as skills. You don't
run a server, install scripts or set up a database. You also decide what gets spent.

**Topics:** SEO · AEO · GEO · AI search visibility · technical SEO · log file analysis ·
Search Console · GA4 · content strategy · competitor research · voice of customer · reporting

## Contents

- [Skills](#skills)
- [How it fits together](#how-it-fits-together)
- [You control the cost](#you-control-the-cost)
- [Install](#install)
- [Connect your data](#connect-your-data)
- [History without a database](#history-without-a-database)
- [Contributing](#contributing)

## Skills

**Start**

| Skill | What it does | Paid calls |
|---|---|---|
| `setup` | Checks connections and writes the project brief: brand, competitors, market, buyer prompts, data sources, budget | none |

**AI search (AEO / GEO)**

| Skill | What it does | Paid calls |
|---|---|---|
| `ai-visibility` | Asks ChatGPT, Gemini, Perplexity, Claude and Google AI your buyer prompts: who is mentioned, recommended and cited, and whether claims about you are accurate | DataForSEO |
| `backlink-gap` | Lists sites that cite or link to competitors but not you, with the sources AI answers rely on first | optional DataForSEO |

**Market and audience**

| Skill | What it does | Paid calls |
|---|---|---|
| `competitor-research` | Covers each competitor's positioning, pricing, proof and recent moves, with optional keyword overlap | optional DataForSEO |
| `voice-of-customer` | Collects buyers' pains, objections, switching triggers and exact words from Reddit, reviews and forums | none |
| `keyword-research` | Builds topic clusters with search and AI demand, difficulty, intent and AI Overview presence | DataForSEO |

**Your own data**

| Skill | What it does | Paid calls |
|---|---|---|
| `search-performance` | Reads Search Console (and Bing) for striking-distance queries, low CTR, decay, cannibalization, branded vs unbranded | none |
| `ai-traffic` | Reads GA4 for visits from ChatGPT, Perplexity, Claude, Gemini and Copilot, with landing pages and conversions | none |
| `crawl-logs` | Shows which search and AI crawlers fetch your pages, checked against their published IP ranges, with errors and gaps | none |
| `page-explorer` | Joins every signal per page and sorts pages into segments such as *crawled, not cited* and *earning but broken* | none |

**Pages and site**

| Skill | What it does | Paid calls |
|---|---|---|
| `content-brief` | Shows what wins a question in Google and AI answers, and briefs the page that should win it | optional DataForSEO |
| `page-optimize` | Checks one page for answer-first structure, citable facts, proof, schema and crawler access, and gives ranked edits | none |
| `site-health` | Finds the defects that block crawling, indexing or AI crawlers | optional Firecrawl or DataForSEO |

**Plan and report**

| Skill | What it does | Paid calls |
|---|---|---|
| `change-review` | Compares runs, checks whether a fix worked, and separates real changes from noise | none, unless you re-measure |
| `action-plan` | Turns the findings into five to eight prioritized actions, each with owner, effort and a check | none |
| `seo-aeo-report` | Builds the CiteLadder report: one self-contained, printable HTML report with a fixed 13-section structure and optional white-label branding | none |

Ask in plain words, such as "Which of our pages do AI crawlers visit but never cite?" or
"Create our November SEO and AEO report", or name a skill.

## How it fits together

```text
setup ─► outside-in:  ai-visibility · competitor-research · voice-of-customer · keyword-research · backlink-gap
      ─► your data:   search-performance (GSC) · ai-traffic (GA4) · crawl-logs (logs)
      ─► pages:       site-health · page-optimize · content-brief
                         │
                         ▼
               page-explorer  (every signal, per page)
                         │
                         ▼
     action-plan ─► seo-aeo-report ─► change-review (next month)
```

With no account data, the outside-in skills still give you a full prospect audit. Each
source you connect adds a section to the report.

## You control the cost

- Keenable search and page reading are free (rate limited). Your Google data and logs cost
  nothing extra.
- DataForSEO and Firecrawl charge your own accounts, pay as you go.
- Each paid skill has **quick**, **standard** and **deep** depths and starts at quick.
- Before the first paid call, the skill lists the calls, looks up current prices, shows the
  estimate and waits for your yes.
- It stays under the per-run budget in your project brief, reuses results it already has,
  and ends by reporting what it spent.
- DataForSEO's dashboard can also set hard daily spending limits.

## Install

| Client | How |
|---|---|
| Claude Code | `/plugin marketplace add abhij1306/CiteLadder-skills`, then `/plugin install citeladder-skills@citeladder-skills` |
| Codex and ChatGPT desktop | `codex plugin marketplace add abhij1306/CiteLadder-skills`, then install **CiteLadder Skills** from the Plugins directory |
| Claude.ai and other agents | Upload or copy the folders in `plugins/citeladder-skills/skills/` as skills, and add the connectors below |

## Connect your data

**Included in the plugin** (`mcp.json`). DataForSEO and Firecrawl sign in through your
browser the first time (in Claude Code, run `/mcp`).

| Server | Used for | URL |
|---|---|---|
| [Keenable](https://keenable.ai) | Free web search and page reading: competitors, reviews, forums, pages | `https://api.keenable.ai/mcp` |
| [DataForSEO](https://dataforseo.com/model-context-protocol) | AI answers and mentions, Google results and AI Mode, keywords, backlinks | `https://mcp.dataforseo.com/v3/mcp` |
| [Firecrawl](https://docs.firecrawl.dev/mcp-server) | Site maps and wider crawls for `site-health` | `https://mcp.firecrawl.dev/v2/mcp-oauth` |

**Your own accounts (optional).** Add these yourself, because they use your Google
credentials. Any server that does the job works, and so does an export file.

| Source | Skill | Options |
|---|---|---|
| Google Search Console | `search-performance` | No official Google server yet. Use an open-source server such as `mcp-gsc`, a hosted connector you trust, or a Performance export. |
| Google Analytics 4 | `ai-traffic` | Google's official [GA4 MCP](https://github.com/googleanalytics/google-analytics-mcp): `claude mcp add analytics-mcp -- pipx run analytics-mcp` with read-only Google credentials, or an Explore export |
| Server or CDN logs | `crawl-logs` | Upload access logs or a CDN export (Cloudflare, Fastly, Vercel, Netlify). A Cloudflare MCP can stand in. |
| Bing Webmaster Tools | `search-performance` | Any Bing Webmaster MCP, or an export |

Notes for some clients:

- **Claude.ai custom connectors:** use `https://api.keenable.ai/mcp-oauth` for Keenable.
- **Clients without browser sign-in:** DataForSEO accepts an
  `Authorization: Basic <base64 of login:password>` header.
- **DataForSEO templates:** its [template gallery](https://dataforseo.com/templates/) has more
  workflows.

## History without a database

Each run ends with a short *Run record* block. Create a **Claude or ChatGPT Project** for your
site, add the brief from `setup`, and run the skills there. The project's chats become your
history: `change-review` compares the records, and `seo-aeo-report` builds from them. In
Claude Code or Codex, the skills also save the brief, records and reports under
`citeladder/<domain>/`.

## Track it over time

These skills take snapshots when you ask. To measure the same prompts on a schedule, collect
crawl logs and traffic continuously, and share results with a team, use
[CiteLadder Cloud](https://citeladder.com). Its official plugin is in the
[ChatGPT plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6b04f8e29ee481919d3827248811c8f4)
and also connects Claude, Codex, Cursor and Grok; see
[CiteLadder](https://github.com/abhij1306/CiteLadder/tree/main/plugins/citeladder#install).
To self-host the full app, see [CiteLadder on GitHub](https://github.com/abhij1306/CiteLadder).

## Contributing

Skills are plain markdown, so improving one takes no code. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
