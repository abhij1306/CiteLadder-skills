---
name: keyword-research
description: Build a keyword and question plan for a topic, seed list or competitor - search volume, AI search demand, difficulty, intent and which queries show Google AI Overviews - grouped into topic clusters and ordered by what the site can win, using DataForSEO through MCP. Use for keyword research, a content plan, topic clusters, AI Overview keywords, or "what should we write about".
---

# Keyword research

Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`. Ask for seeds: topics, a keyword list or a competitor domain.

**Calling DataForSEO.** The remote server exposes one tool, `api_request`. Call it as
`api_request({method: "POST", path: "<path>", data: [{...one task...}]})`. Results are in the
top-level `items` (an older connector with one named tool per endpoint returns them in
`tasks[0].result`; the fields underneath are the same). Leave `noAiMode` off. Set it to
`true` only to re-send one call whose answer is missing a field you need. The `docs_search`
tool is free: use it to confirm a path or field rather than guessing. A 401 error means the
connection isn't signed in, so stop and say so.

**Not for:** AI buyer prompts (`prompt-builder`), or the site's own query data (`search-performance`).

## Depth

| Depth | Expansion | Enrichment | Typical calls |
|---|---|---|---|
| quick | 1 `keyword_ideas` call, limit 200 | none: use the fields it returns inline | 1 |
| standard | ideas + suggestions for up to 3 seeds, limit 500 | AI search volume for the top 100 | ~5 |
| deep | standard + `keywords_for_site` on 1 to 3 competitors, limit 1000 | + Google Ads volume where it's missing | ~10 |

Labs bills per task plus per returned item, so `limit` is the main cost lever.

## Calls

| Purpose | Path | Body |
|---|---|---|
| Ideas (default) | `/v3/dataforseo_labs/google/keyword_ideas/live` | `{"keywords": [<up to 200 seeds>], "location_name": "...", "language_code": "...", "include_serp_info": true, "closely_variants": true, "order_by": ["keyword_info.search_volume,desc"], "limit": 200}` |
| Long tail containing a seed | `/v3/dataforseo_labs/google/keyword_suggestions/live` | `{"keyword": "<one seed>", ... , "include_serp_info": true}` |
| A competitor's keywords | `/v3/dataforseo_labs/google/keywords_for_site/live` | `{"target": "competitor.com", ...}` |
| AI search demand | `/v3/ai_optimization/ai_keyword_data/keywords_search_volume/live` | `{"keywords": [...], "location_name": "...", "language_code": "..."}` |
| Google Ads volume gap-fill | `/v3/keywords_data/google_ads/search_volume/live` | `{"keywords": [...up to 1000], ...}` |
| Check the location | GET `/v3/dataforseo_labs/locations_and_languages` | Free lookup for the Labs calls, which support countries only. Run it before any paid call. The Google Ads gap-fill has its own list at `/v3/keywords_data/google_ads/locations`. |

Where to find fields on each item:

- volume: `keyword_info.search_volume`
- CPC: `keyword_info.cpc`
- difficulty: `keyword_properties.keyword_difficulty`
- intent: `search_intent_info.main_intent`
- SERP features: `serp_info.serp_item_types`. It includes `ai_overview` when Google shows
  one, and needs `include_serp_info: true`.
- AI demand: `ai_search_volume`

To list only queries that show AI Overviews, keep the items whose `serp_info.serp_item_types`
contains `ai_overview` after the call. Don't send an untested filter operator in a paid call;
confirm one with `docs_search` first.

## Steps

1. Check the location for free, then estimate the cost and wait for a yes.
2. Expand from the seeds. Merge the results and drop duplicates by lowercased keyword,
   keeping the highest volume. Drop off-topic terms and brand terms that belong to other
   companies.
3. Enrich only the final list, in bulk. Don't fetch volume a second time if you already
   have it.
4. Group the terms into **topic clusters** by the buyer job they serve, not by similar
   words: split a cluster when the decision, offer or format differs. One pillar per
   cluster. Label each cluster's intent: informational, commercial, transactional or
   navigational.
5. Rank the clusters by what the site can win: demand (search plus AI volume), set against
   difficulty and against how well the cluster fits what the brand sells. Mark where Google
   shows an AI Overview: being cited in it matters more than ranking 1 there.
6. Check the site for an existing page per cluster, and give each an action: keep,
   refresh, expand, create or defer. Two pages sharing a query isn't cannibalization unless
   intent or performance shows harm.
7. Offer to turn the top clusters into tracked prompts with `prompt-builder`.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- A cluster table with columns for cluster, pillar keyword, total volume, AI volume, median
  difficulty, intent, AI Overview share, and fit.
- The ten keywords to target first, with the page type each needs (guide, comparison,
  product, FAQ).
- Leave out anything the data doesn't support. Say which metrics are estimates.

## Stop if

- The market isn't supported by the endpoint. Say so, and offer the nearest market.
- The estimate exceeds the budget. Offer a smaller seed list.

## Spend

Keenable is free (rate limited). DataForSEO and Firecrawl charge the user's own accounts, so
the user decides what gets spent:

1. **Plan before paying.** List the paid calls (endpoint × count) for the chosen depth. Look
   up current prices on https://dataforseo.com/pricing/dataforseo-labs, https://dataforseo.com/pricing/keywords-data and https://dataforseo.com/pricing/ai-optimization, and show the estimated cost before the first paid call.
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
`citeladder/<domain>/<YYYY-MM-DD>-keyword-research.md`.

```text
CiteLadder run · keyword-research · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Seeds: ... · Keywords kept: <n>
Clusters: <name> vol <n> AI <n> KD <n> intent <x> AIO <n>%; ...
First targets: <keyword> -> <page type>; ...
```
