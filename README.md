<div align="center">

# CiteLadder Skills

[![CI](https://github.com/abhij1306/CiteLadder-skills/actions/workflows/ci.yml/badge.svg)](https://github.com/abhij1306/CiteLadder-skills/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-14532d)](LICENSE)
![Version](https://img.shields.io/badge/version-0.3.1-14532d)
![Skills](https://img.shields.io/badge/skills-24-14532d)
![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-d97757)
![Codex and ChatGPT plugin](https://img.shields.io/badge/Codex_%26_ChatGPT-plugin-10a37f)
![Gemini CLI and Cursor](https://img.shields.io/badge/Gemini_CLI_%26_Cursor-extension-4285f4)
![MCP](https://img.shields.io/badge/MCP-Keenable_%C2%B7_DataForSEO_%C2%B7_Firecrawl-555)

**Free, open-source, end-to-end SEO and AEO for your AI assistant.**

</div>

Find out what ChatGPT, Gemini, Perplexity, Claude and Google AI tell your buyers, and whether
it's true. Connect your Search Console, GA4 and server logs to see the clicks, AI referrals
and AI crawler visits behind it, page by page. Then get a plan, the pages to write, and a
client-ready report.
These are the methods behind [CiteLadder](https://citeladder.com), packaged as skills. You don't
run a server, install scripts or set up a database. You also decide what gets spent.

**Topics:** SEO · AEO · GEO · AI search visibility · technical SEO · log file analysis ·
Search Console · GA4 · query fan-out · AI readiness · content strategy · competitor research ·
voice of customer · reporting

## Quick install

**Claude Code plugin** (skills and the bundled MCP servers):

```text
/plugin marketplace add abhij1306/CiteLadder-skills
/plugin install citeladder-skills@citeladder-skills
```

**Every skill, with git:**

```bash
git clone --depth 1 https://github.com/abhij1306/CiteLadder-skills.git
mkdir -p ~/.claude/skills && cp -r CiteLadder-skills/skills/* ~/.claude/skills/
```

**Every skill, without git:**

```bash
mkdir -p ~/.claude/skills && curl -fsSL https://github.com/abhij1306/CiteLadder-skills/archive/refs/heads/main.tar.gz \
  | tar -xz --strip-components=2 -C ~/.claude/skills CiteLadder-skills-main/skills
```

**One skill:**

```bash
curl -fsSL --create-dirs -o ~/.claude/skills/ai-visibility/SKILL.md \
  https://raw.githubusercontent.com/abhij1306/CiteLadder-skills/main/skills/ai-visibility/SKILL.md
```

For Codex use `~/.codex/skills`, and for other agents their skills folder. Copied skills
don't bring the MCP servers: add them from [Connect your data](#connect-your-data). To
update, run the same command again. `seo-aeo-report` also needs its `references/` folder,
so install it with git or the full download. Some skills take call details from another
(`ai-shelf`, `backlink-gap`, `brand-facts` and `content-brief` from `ai-visibility`), so
copy those together.

**Other clients:**

| Client | How |
|---|---|
| Codex and ChatGPT desktop | `codex plugin marketplace add abhij1306/CiteLadder-skills`, then install **CiteLadder Skills** from the Plugins directory |
| Gemini CLI | `gemini extensions install https://github.com/abhij1306/CiteLadder-skills`, then `/mcp auth dataforseo` and `/mcp auth firecrawl` to sign in |
| Cursor | Add this repo as a plugin (Cursor reads `.cursor-plugin/plugin.json`), or copy the folders in `skills/` into `.cursor/skills` |
| Claude.ai and other agents | Upload or copy the folders in `skills/` as skills, and add the servers from [Connect your data](#connect-your-data) |

## Contents

- [Skills](#skills)
- [Where to start](#where-to-start)
- [How it fits together](#how-it-fits-together)
- [How the skills answer](#how-the-skills-answer)
- [You control the cost](#you-control-the-cost)
- [Connect your data](#connect-your-data)
- [History without a database](#history-without-a-database)
- [Contributing](#contributing)

## Skills

### Get started

Set up the project once. Every other skill reads its brief.

| Skill&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | What it does | Paid calls |
|---|---|---|
| `setup` | Checks connections and writes the project brief: brand, competitors, market, buyer prompts, data sources, budget, and a route to follow | none |
| `prompt-builder` | Builds the buyer prompts to track: topics and needs, a core, brand and comparison mix across buying stages, screened for advice questions and duplicates | none |

### See what AI says about you

What ChatGPT, Gemini, Perplexity, Claude and Google AI answer, and whether it is right.

| Skill&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | What it does | Paid calls |
|---|---|---|
| `ai-visibility` | Asks the assistants your buyer prompts: who is mentioned, recommended and cited, and which sources they rely on | DataForSEO |
| `brand-facts` | Checks the claims answers make against your confirmed fact sheet, scores accuracy, and reads praise and criticism against competitors | optional DataForSEO |
| `query-fan-out` | Finds the searches assistants run behind each prompt, and whether your site answers each one | optional DataForSEO |
| `ai-shelf` | For stores: which of your products answers recommend, rank first and price correctly, and which competitor products win | DataForSEO |

### Know your market

Competitors, buyers and demand, mostly from free web research.

| Skill&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | What it does | Paid calls |
|---|---|---|
| `competitor-research` | Covers each competitor's positioning, pricing, proof and recent moves, with optional keyword overlap | optional DataForSEO |
| `voice-of-customer` | Collects buyers' pains, objections, switching triggers and exact words from Reddit, reviews and forums | none |
| `keyword-research` | Builds topic clusters by buyer job, with search and AI demand, difficulty, intent and AI Overview presence | DataForSEO |
| `backlink-gap` | Lists sites that cite or link to competitors but not you, with the sources AI answers rely on first | optional DataForSEO |

### Read your own data

Your Search Console, GA4 and logs, joined page by page.

| Skill&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | What it does | Paid calls |
|---|---|---|
| `search-performance` | Reads Search Console (and Bing) for striking-distance queries, low CTR, decay, branded vs unbranded, and the generative AI report | none |
| `ai-traffic` | Reads GA4 for visits from ChatGPT, Perplexity, Claude, Gemini and Copilot, with landing pages and conversions | none |
| `crawl-logs` | Shows which search and AI crawlers fetch your pages, checked against their published IP ranges, with errors and gaps | none |
| `page-explorer` | Joins every signal per page and sorts pages into segments such as *crawled, not cited* and *earning but broken* | none |

### Make the site readable

Can search engines and AI assistants reach, read and quote your pages?

| Skill&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | What it does | Paid calls |
|---|---|---|
| `site-health` | Finds the defects that block crawling and indexing: status codes, canonicals, sitemaps, rendering | optional Firecrawl or DataForSEO |
| `ai-readiness` | Checks AI crawler access by purpose, content in the server HTML, answer-first structure, trust signals and structured data | none (optional Firecrawl for markup) |
| `page-optimize` | Checks one page for answer-first structure, citable facts, proof, schema and crawler access, and gives ranked edits | none (optional Firecrawl for markup) |

### Create pages

From the question a page should win to the finished copy.

| Skill&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | What it does | Paid calls |
|---|---|---|
| `content-brief` | Shows what wins a question in Google and AI answers, and briefs the page that should win it | optional DataForSEO |
| `content-write` | Writes or refreshes the complete page from the brief and your real facts, and lists missing facts instead of inventing them | none |
| `comparison-page` | Writes honest "X vs Y", "alternatives" and "best X for Y" pages with sourced, dated facts and a verdict per option | none |
| `programmatic-pages` | Decides whether a family of templated pages is worth building, and plans a small pilot with a data contract | none |

### Plan and report

Turn findings into work, a report, and a check that it worked.

| Skill&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; | What it does | Paid calls |
|---|---|---|
| `action-plan` | Turns the findings into now, next and later actions, each with owner, effort, a check and the skill that does it | none |
| `seo-aeo-report` | Builds the CiteLadder report: one self-contained, printable HTML report with a fixed 13-section structure and optional white-label branding | none |
| `change-review` | Compares runs, checks whether a fix worked, and separates real changes from noise | none, unless you re-measure |

Ask in plain words, such as "Which of our pages do AI crawlers visit but never cite?" or
"Create our November SEO and AEO report", or name a skill.

## Where to start

Run `setup` first. It reads your site and recommends one of these routes:

| Situation | Route |
|---|---|
| Prospect audit, no account access | `ai-visibility` → `competitor-research` → `ai-readiness` → `action-plan` → `seo-aeo-report` |
| "Does ChatGPT recommend us?" | `ai-visibility` → `brand-facts` → `query-fan-out` → `backlink-gap` |
| Traffic dropped | `search-performance` → `site-health` → `ai-traffic` → `change-review` |
| AI crawlers or agents can't read us | `ai-readiness` → `crawl-logs` → `site-health` |
| Online store | `ai-shelf` → `ai-readiness` → `comparison-page` |
| What to write next | `keyword-research` → `query-fan-out` → `content-brief` → `content-write` |
| Monthly client work | measure → `page-explorer` → `action-plan` → `seo-aeo-report` → `change-review` next month |

## How it fits together

```text
setup ─► prompt-builder
      ─► outside-in:  ai-visibility · brand-facts · query-fan-out · ai-shelf
                      competitor-research · voice-of-customer · keyword-research · backlink-gap
      ─► your data:   search-performance (GSC) · ai-traffic (GA4) · crawl-logs (logs)
      ─► site:        site-health · ai-readiness · page-optimize
                         │
                         ▼
               page-explorer  (every signal, per page)
                         │
                         ▼
     action-plan ─► content-brief ─► content-write · comparison-page · programmatic-pages
                ─► seo-aeo-report ─► change-review (next month)
```

With no account data, the outside-in skills still give you a full prospect audit. Each
source you connect adds a section to the report.

## How the skills answer

- **They say what they're not for.** Each skill names the skill to use instead, and when to
  stop and ask (a 401, a sitewide `noindex`, a budget overrun).
- **Every audit finding shows its evidence:** *measured* (from a tool or export), *seen* (read on
  the page) or *inferred*. Fixes are ranked *blocker*, *material*, *improvement* or
  *verify*. The writing skills cite their sources instead.
- **No invented numbers.** A failed call is "not measured", and a missing source is "not
  connected", never zero.
- **Each run ends with a Run record,** so `change-review` and `seo-aeo-report` can build on
  it. Skills that measure pages also save a page table for `page-explorer`.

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
