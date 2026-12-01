---
name: competitor-research
description: Research a brand's competitors - positioning, pricing, features, proof, recent moves and how AI assistants and Google describe them - with Keenable web search for free, adding DataForSEO keyword and ranking overlap when the user wants numbers. Use for competitor analysis, a competitive landscape, battlecards, "who are our competitors", or "how do we compare to X".
---

# Competitor research

Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** share of voice in AI answers (`ai-visibility`), or links and citations to earn (`backlink-gap`).

## Depth

| Depth | Sources | Paid calls |
|---|---|---|
| quick | Keenable only: each competitor's site plus third-party pages about it | 0 |
| standard | quick + DataForSEO organic competitors and keyword overlap | 1 + 1 per competitor |
| deep | standard + the top ranked pages per competitor | standard + 1 per competitor |

## Keenable (free)

- `search_web_pages`: one focused query per question. Use the `site` parameter to stay on a
  competitor's domain, and `published_after: "180d"` for recent moves. Send at most five calls at once.
- `fetch_page_content`: up to 20 URLs per call. Read the home, pricing, product, customers
  and changelog or blog pages in one batch per competitor. If a page looks stale, read it
  live with `max_age_hours: 0`.

Queries that work:

- `<competitor> pricing`
- `<competitor> vs <brand>`
- `<competitor> alternatives`
- `<competitor> review`
- `<competitor> announces` (recent moves)
- `customers`, with `site` set to the competitor's domain

## DataForSEO (standard and deep)

**Calling DataForSEO.** The remote server exposes one tool, `api_request`. Call it as
`api_request({method: "POST", path: "<path>", data: [{...one task...}]})`. Results are in the
top-level `items` (an older connector with one named tool per endpoint returns them in
`tasks[0].result`; the fields underneath are the same). Leave `noAiMode` off. Set it to
`true` only to re-send one call whose answer is missing a field you need. The `docs_search`
tool is free: use it to confirm a path or field rather than guessing. A 401 error means the
connection isn't signed in, so stop and say so.

| Purpose | Path | Body |
|---|---|---|
| Who else ranks for the brand's keywords | `/v3/dataforseo_labs/google/competitors_domain/live` | `{"target": "brand.com", "location_name": "...", "language_code": "...", "limit": 10}` |
| Keywords a competitor ranks for that the brand doesn't | `/v3/dataforseo_labs/google/domain_intersection/live` | `{"target1": "competitor.com", "target2": "brand.com", "intersections": false, "location_name": "...", "language_code": "...", "order_by": ["keyword_data.keyword_info.search_volume,desc"], "limit": 100}` |
| A competitor's best pages | `/v3/dataforseo_labs/google/relevant_pages/live` | `{"target": "competitor.com", "location_name": "...", "language_code": "...", "limit": 20}` |

Labs endpoints take a country only, never a city. In `domain_intersection`, keyword fields
sit under `keyword_data.keyword_info`, and `total_count` gives the full size of the gap.

## Steps

1. List the competitors from the brief, or confirm them with the user.
2. For each competitor, collect the evidence below with Keenable. Cite a URL for every
   claim.
   - **Positioning:** headline promise, target buyer, category words.
   - **Offer:** plans, prices, free tier, contract terms. Say if pricing isn't public.
   - **Proof:** named customers, numbers, awards, review ratings, with the source of each.
   - **Recent moves:** launches, funding, pricing changes in the last 6 months.
   - **What others say:** third-party reviews and comparisons. Keep them apart from the
     competitor's own claims.
3. At standard depth, after showing the estimate and getting a yes, add the ranking
   overlap and the top gap keywords.
4. Compare honestly: where each competitor is stronger, where the brand is stronger, and
   where the evidence is thin.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- A comparison table with one row per competitor and columns for positioning, price, proof,
  recent move and the source.
- For each competitor: their strongest claim, their weak spot and one way the brand can win
  against them, each tied to evidence.
- At standard depth and above: the top gap keywords with volume, grouped by topic.
- Leave out anything you couldn't verify, and say what's missing.

## Stop if

- A suggested competitor is really a partner, reseller or directory. Confirm with the user.
- The estimate for keyword overlap exceeds the budget. Offer the free research only.

## Spend

Keenable is free (rate limited). DataForSEO and Firecrawl charge the user's own accounts, so
the user decides what gets spent:

1. **Plan before paying.** List the paid calls (endpoint × count) for the chosen depth. Look
   up current prices on https://dataforseo.com/pricing/dataforseo-labs, and show the estimated cost before the first paid call.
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
`citeladder/<domain>/<YYYY-MM-DD>-competitor-research.md`.

```text
CiteLadder run · competitor-research · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Competitors: <name> (<domain>): <positioning in 5 words> · <price> · <recent move>; ...
Brand edge: ... · Brand gaps: ...
Gap keywords (standard+): <keyword> <volume>; ...
```
