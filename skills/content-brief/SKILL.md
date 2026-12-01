---
name: content-brief
description: Brief the page that should win a buyer question in Google and AI answers - what currently ranks and gets cited, what those pages cover, what buyers ask, and the outline, facts, sources and FAQ the new or refreshed page needs - using Keenable for free and optionally the DataForSEO live SERP. Use for a content brief, writing or refreshing a page for a keyword or prompt, or "how do we get cited for X".
---

# Content brief

The input is one target: a keyword, a buyer prompt or a page to refresh. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** writing the page (`content-write`, `comparison-page`), reviewing a live page (`page-optimize`), or choosing topics (`keyword-research`).

## Depth

| Depth | Research | Paid calls |
|---|---|---|
| quick | Keenable search plus reading the top 5 to 8 pages | 0 |
| standard | quick + the DataForSEO live Google SERP (People Also Ask, AI Overview sources) | 1 |
| deep | standard + 2 live AI answers to the prompt (see `ai-visibility`) | 3 |

## Calls

- Keenable `search_web_pages` for the target and two or three variations. Then
  `fetch_page_content` on the pages that rank and get cited, in one call.
- DataForSEO (standard): `api_request` POST `/v3/serp/google/organic/live/advanced` with
  `{"keyword": "...", "location_name": "...", "language_code": "...", "depth": 10}`. Read
  `items[]` by `type`:
  - `organic`: rank, domain, URL, title
  - `people_also_ask`: the questions
  - `ai_overview`: its text and `references[]`, the cited pages
  - `featured_snippet`
- Deep: `/v3/ai_optimization/{llm}/llm_responses/live` with the prompt and
  `web_search: true`. Note who is named, and the cited `sections[].annotations[].url`.

## Steps

1. Restate the target as the buyer's question and name the intent. Pick the page type that
   matches the intent: guide, comparison, product, pricing or FAQ.
2. Read what wins. For each top page, note its angle, headings, depth, the facts and numbers
   it gives, its freshness, and any schema it uses. Find what every winner covers (the table
   stakes) and what none of them covers well (the gap to own).
3. Add the buyer's view. Use questions from People Also Ask and from Reddit or forums
   (`voice-of-customer` runs a fuller version of this). Add the searches AI assistants run
   for the question when `query-fan-out` has them.
4. Write the brief.

## The brief

- **Title and H1** that answer the question, plus a meta description of 155 characters or
  fewer.
- **The answer first:** a 40 to 60 word direct answer to open the page. AI assistants quote
  this part.
- **Outline:** H2s and H3s phrased as the sub-questions buyers ask, each with the points to
  make.
- **Facts to include, each with its source:** numbers, definitions, prices, comparisons. AI
  models cite specific, checkable claims.
- **Gap to own:** what the winners miss, in one line.
- **Proof:** first-party data, examples, named customers, and the author and expertise to
  show.
- **FAQ:** 4 to 6 real questions with short answers. Add `FAQPage` schema only if the
  questions are visible on the page.
- **Schema:** `Article`, `Product`, `SoftwareApplication`, `HowTo` or `FAQPage` to
  match the page.
- **Internal links** to and from related pages, and **sources worth earning a mention on**
  (third-party pages the AI answers cite).

## Rules

- Don't copy competitors' text, and don't pad for word count. Match the depth of the winners
  and beat them on specifics.
- Every fact in the brief carries a source. Mark the facts the brand must supply itself.
- Hand the brief to `content-write`, or to `comparison-page` when the question compares named
  options.

## Stop if

- An existing brand page already targets the question. Brief a refresh, not a duplicate.
- Every winner is a different page type (tools, category pages, videos). Say the brief needs that type.

## Spend

Keenable is free (rate limited). DataForSEO and Firecrawl charge the user's own accounts, so
the user decides what gets spent:

1. **Plan before paying.** List the paid calls (endpoint × count) for the chosen depth. Look
   up current prices on https://dataforseo.com/pricing/serp and https://dataforseo.com/pricing/ai-optimization, and show the estimated cost before the first paid call.
   Wait for a yes. If you can't find a price, write "price unavailable" and still give the
   call count. Never make up a price.
2. **Default to quick.** Stay under the project's budget per run (from the project brief).
   If the estimate is over budget, offer the next smaller depth or a smaller scope.
3. **Cheapest first.** Reuse results already in this conversation or the project. Use
   dataset and bulk endpoints before live and per-item ones, and send one batch rather than
   many single calls.
4. **No guessing.** Retry a failed call once. If it fails again, report it as *not measured*
   and leave it out of totals. Never fill a gap with an estimate presented as data.
5. **Report the spend.** End with the calls made per endpoint and the estimated cost.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-content-brief.md`.

```text
CiteLadder run · content-brief · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Target: <keyword or prompt> · Intent: <x> · Page type: <x>
Winners: <url>; ... · AI Overview: <yes/no, cited: ...>
Gap to own: ...
```
