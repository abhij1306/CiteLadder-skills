---
name: search-performance
description: Read a site's real Google Search Console data, with Bing Webmaster data if it is connected - clicks, impressions, CTR and position by query and page - to find striking-distance queries, low-CTR pages, decaying pages, cannibalization and branded vs unbranded demand. Works with any Search Console MCP or a Performance export. Use for GSC analysis, "why did traffic drop", quick SEO wins, or search performance in a report.
---

# Search performance

Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

This uses the user's own Search Console connection. Detect it by its tools, not by its name: any
server that does the job works. If none is connected, accept an export file instead (CSV or
XLSX), which Claude can read with its code tool.

## Connect Search Console

Google publishes no Search Console MCP server (as of December 2026). Users connect one of
these:

- **An open-source server** that runs on their machine with their own Google Cloud OAuth
  client, such as `mcp-gsc`.
- **A hosted connector**, such as those in the Claude directory or ChatGPT plugins. Hosted
  connectors are third parties that read the user's data, so the user chooses one, not the
  skill.
- **An export:** Search Console → Performance → Export, which gives queries, pages,
  countries, devices and dates.

If **Bing Webmaster Tools** is connected or exported, read the same metrics from it. Bing's
index feeds Copilot and other assistants.

## Queries to run

Use the search analytics tool with metrics clicks, impressions, CTR and position. Compare
the last 28 days with the 28 days before, and the last 3 months with the same 3 months a year
earlier when there is enough history. Data lags about 2 to 3 days, so end the window 3 days
ago.

| Question | Dimensions | Filter or rule |
|---|---|---|
| Overall trend | date | none |
| Top queries | query | Up to 1,000 rows. Mark a query as branded if it contains the brand or an alias. |
| Top pages | page | Up to 1,000 rows. |
| Query × page | query, page | For cannibalization and striking distance. |
| Markets | country, device | Only if the brief lists several markets. |

Search Console counts AI Overview and AI Mode impressions inside Web search, with no
separate breakdown. Don't present any number as AI Overview traffic.

## Findings

- **Striking distance:** queries at position 8 to 20 with impressions in the top quartile.
  The fix is usually to strengthen the existing page, not to write a new one.
- **Low CTR:** queries at position 1 to 5 whose CTR is well below the site's own median for
  the same position. Rewrite the title and description, or check whether an AI Overview or
  other SERP features take the clicks. `content-brief` standard depth can confirm this.
- **Decay:** pages whose clicks fell more than 30% between periods, with the queries that
  were lost.
- **Cannibalization:** one query where two or more pages each get 20% or more of the
  impressions and the ranking page flips. Recommend which page should win.
- **Branded vs unbranded:** the share of clicks, and the trend for each. Unbranded growth is
  discovery; branded growth is demand created elsewhere.
- **Pages with impressions but no clicks,** and important pages with no impressions at all
  (check them in `site-health`).

## Answer

- A headline table of clicks, impressions, CTR and average position, now vs before, split
  into branded and unbranded.
- The top 10 actions across the findings, each with the query or page, the numbers and the
  fix.
- Limits: the anonymized-query share (clicks not explained by visible queries), the sampling
  and the date window.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-search-performance.md`.

```text
CiteLadder run · search-performance · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Window: <start>-<end> vs <start>-<end> · Source: <GSC connector|export>
Clicks <n> (<±%>) · Impr <n> (<±%>) · CTR <n>% · Pos <n> · Branded click share <n>%
Striking distance: <query> pos <n> impr <n>; ...
Decaying pages: <url> <±%>; ...
```
