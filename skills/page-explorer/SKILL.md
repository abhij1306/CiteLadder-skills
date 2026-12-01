---
name: page-explorer
description: The holistic, page-by-page view - join every source the user has connected (AI crawler hits, AI referrals, AI citations, Search Console clicks and impressions, GA4 organic sessions and conversions, site health findings, errors) on one URL key and sort pages into actionable segments like crawled-but-not-cited or earning-but-broken. Use when several sources are connected, for "which pages matter", a page-level audit, or before an action plan or report.
---

# Page explorer

This skill gives one row per page with every signal the project has. It makes no new paid
calls: it reads the page tables other skills save (`citeladder/<domain>/*-pages.csv`, or files
in the Project) and connected tools such as Search Console and GA4, and asks before running
any skill that costs money. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** one page in depth (`page-optimize`), or a sitewide crawl (`site-health`).

## Sources and columns

Use whatever is available, and leave a column blank, never zero, when its source is missing.
A source with no page table and no live connector is missing: never rebuild page rows from a
run record's summary lines.

| Column | Source |
|---|---|
| AI crawler hits, last AI fetch, 4xx/5xx to bots | `crawl-logs` |
| AI referral sessions, AI key events | `ai-traffic` (GA4) |
| AI citations (answers that cite the page) | `ai-visibility` page table (deep runs add `top_mentioned_pages`) |
| Search clicks, impressions, position | `search-performance` (Search Console) |
| AI feature impressions (AI Overviews and AI Mode) | `search-performance` (generative AI report) |
| Organic sessions, key events | `ai-traffic` organic report (GA4) |
| Findings (defects) | `site-health`, `ai-readiness`, `page-optimize` |
| Referring domains (optional) | `backlink-gap` |

**Join key:** use the canonical URL. Lowercase the host, drop `www.`, the fragment and
tracking parameters, and normalize trailing slashes. Group pages by folder (the first path
segment) and by type (product, article, docs, category, other).

## Segments

| Segment | Rule | Usual action |
|---|---|---|
| Earning but broken | Clicks, AI referrals or citations > 0, **and** findings or 4xx/5xx > 0 | Fix first: the page earns and is at risk |
| Crawled, not cited | AI bots fetch it, but no citations and no AI referrals | Make it answer-first with citable facts (`page-optimize`) |
| Cited, not fetched lately | Cited in answers, but no AI fetch in 30+ days | Check access and freshness, and update the page |
| In AI features, few clicks | High AI feature impressions, low or falling clicks, steady position | Make the page the cited source (`page-optimize`), and judge it on conversions |
| Search demand, weak CTR | High impressions and position ≤ 10, with low CTR | Rewrite the title and snippet, or answer the query in the first lines |
| Striking distance | Position 8 to 20 with high impressions | Strengthen the page and add internal links |
| AI visits, no conversions | AI referrals > 0 and key events = 0 | Add a clear next step that matches the question |
| Invisible | No crawl, clicks, citations or referrals | Check indexing, merge or remove it |

## Steps

1. List which sources are present, with each one's date window. Mixing windows is fine if
   you label them.
2. Build the joined table with the assistant's code tool when the data is large. Keep at least the
   top 200 pages by combined signal.
3. Assign the segments. A page can be in more than one.
4. Summarize by folder and type, which shows template problems.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- Which sources were used and which are missing (the skill that would add each).
- For each segment: the page count, the top five pages with their key numbers, and the
  action.
- The top ten pages overall, with a one-line verdict for each.
- If the user wants to explore, offer a downloadable CSV or a self-contained HTML table. The
  table can sort and filter with a small inline script, and loads nothing from outside.

## Stop if

- Only run records exist, with no page tables or connectors. Name the skills to re-run so
  they save their page table.
- Fewer than two sources are available. Run the source skill instead; a join adds little.
- The sources' windows are months apart. Label them, and don't compare across them.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-page-explorer.md`.

```text
CiteLadder run · page-explorer · <domain> · <YYYY-MM-DD>
Market: <country, language> · Spend: <calls, est. cost>
Sources: <list with windows> · Pages: <n>
Segments: earning-but-broken <n>; crawled-not-cited <n>; cited-not-fetched <n>; AI-features-few-clicks <n>; weak-CTR <n>; striking <n>; AI-no-conversion <n>; invisible <n>
Top pages: <path>: <verdict>; ...
```
