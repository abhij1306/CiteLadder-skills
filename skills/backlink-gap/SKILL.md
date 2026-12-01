---
name: backlink-gap
description: Find sites that link to or cite competitors but not the brand - referring domains, cited sources in AI answers, and lists and reviews to get onto - filtered for spam and ranked as outreach targets, using DataForSEO Backlinks and AI Optimization data plus Keenable. Use for link building, digital PR, "where are competitors mentioned", or which sources to get listed on for AI visibility.
---

# Backlink gap

Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Calling DataForSEO.** The remote server exposes one tool, `api_request`. Call it as
`api_request({method: "POST", path: "<path>", data: [{...one task...}]})`. Results are in the
top-level `items` (an older connector with one named tool per endpoint returns them in
`tasks[0].result`; the fields underneath are the same). Leave `noAiMode` off. Set it to
`true` only to re-send one call whose answer is missing a field you need. The `docs_search`
tool is free: use it to confirm a path or field rather than guessing. A 401 error means the
connection isn't signed in, so stop and say so.

The DataForSEO Backlinks API may need its own plan or minimum. Check the pricing page
first. If the user doesn't have it, use quick depth, which needs no Backlinks API.

**Not for:** competitor positioning (`competitor-research`), or measuring AI answers (`ai-visibility`).

## Depth

| Depth | Sources | Paid calls |
|---|---|---|
| quick | Domains cited in AI answers (from `ai-visibility` runs) + Keenable searches for "best <category>" lists and reviews | 0 to 1 |
| standard | quick + Backlinks `domain_intersection` for each competitor (limit 200) + spam scores | 1 per competitor + 1 |
| deep | standard with limit 1000 + `referring_domains` for the brand | 1 per competitor + 2 |

## Calls

| Purpose | Path | Body |
|---|---|---|
| Domains linking to a competitor, not the brand | `/v3/backlinks/domain_intersection/live` | `{"targets": {"1": "competitor.com"}, "exclude_targets": ["brand.com"], "limit": 200}`. `targets` is an object keyed "1", "2"; `exclude_targets` is an array. Call **once per competitor**: several targets in one call returns only domains that link to all of them. If one target is rejected, use `referring_domains` per competitor and drop the brand's domains. |
| Spam filter | `/v3/backlinks/bulk_spam_score/live` | `{"targets": [<up to 1000 domains>]}`. Read `spam_score` (0 to 100). |
| The brand's referring domains | `/v3/backlinks/referring_domains/live` | `{"target": "brand.com", "limit": 1000}` |
| Sources AI cites for a topic | `/v3/ai_optimization/llm_mentions/top_mentioned_domains/live` | See `ai-visibility`. |

Backlinks `rank` uses a 0 to 1000 scale. Show it as is, or label any conversion you make.

## Steps

1. Start free. Collect the domains AI answers cite for the category (from earlier run
   records, or one dataset call), then use Keenable to find "best <category>" lists, review
   sites, directories and comparison pages that name competitors but not the brand.
2. At standard depth, after the estimate and a yes, run the intersection for each
   competitor and merge the results. A domain that links to two or more competitors is a
   stronger target.
3. Drop domains with a spam score of 60 or more, link farms, and sites that aren't relevant.
4. For each target, find the page that mentions the competitors, and pick one move:
   correction, editorial inclusion, link reclamation, expert contribution, an original asset,
   or a community answer. A live backlink, an unlinked mention, a cited source that names the
   brand and an independent recommendation are different outcomes; say which one each move
   aims for.
5. Judge topic fit, audience and whether inclusion is realistic before an authority score,
   which is only an estimate. No bought links or covert edits, and paid sponsorship is
   labelled. Name the contact route to look for (author page, contribution guidelines); never
   guess names or emails.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

A ranked target list with: domain, the page, which competitors it names, whether AI answers
cite it, its rank or authority, its spam score, and the outreach angle. Put the sources AI
cites at the top: they move AI visibility as well as rankings.

## Stop if

- A target looks like a link scheme (paid links, a private blog network, a link farm). Leave it out and say why.
- The estimate exceeds the budget, or the user has no Backlinks plan. Offer quick depth.

## Spend

Keenable is free (rate limited). DataForSEO and Firecrawl charge the user's own accounts, so
the user decides what gets spent:

1. **Plan before paying.** List the paid calls (endpoint × count) for the chosen depth. Look
   up current prices on https://dataforseo.com/pricing (Backlinks API) and https://dataforseo.com/pricing/ai-optimization, and show the estimated cost before the first paid call.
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
`citeladder/<domain>/<YYYY-MM-DD>-backlink-gap.md`.

```text
CiteLadder run · backlink-gap · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Targets: <n> · Cited by AI: <n>
Top targets: <domain> (names <competitors>, angle: ...); ...
```
