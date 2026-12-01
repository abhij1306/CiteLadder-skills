---
name: ai-visibility
description: Measure how ChatGPT, Gemini, Perplexity and Claude answer a brand's buyer questions - who they mention, recommend and cite, which sources they rely on, and where the brand is missing - using DataForSEO AI Optimization through MCP. Use for an AI visibility check, GEO or AEO audit, share of voice in AI answers, "does ChatGPT recommend us", or which sites AI cites in our category.
---

# AI visibility

This skill asks AI models the project's buyer prompts and classifies every answer. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Calling DataForSEO.** The remote server exposes one tool, `api_request`. Call it as
`api_request({method: "POST", path: "<path>", data: [{...one task...}]})`. Results are in the
top-level `items` (an older connector with one named tool per endpoint returns them in
`tasks[0].result`; the fields underneath are the same). Leave `noAiMode` off. Set it to
`true` only to re-send one call whose answer is missing a field you need. The `docs_search`
tool is free: use it to confirm a path or field rather than guessing. A 401 error means the
connection isn't signed in, so stop and say so.

**Not for:** whether the answers are accurate (`brand-facts`), the searches behind them (`query-fan-out`), product recommendations (`ai-shelf`), or writing prompts (`prompt-builder`).

## Depth

| Depth | Live answers | Dataset calls | Typical calls |
|---|---|---|---|
| quick | 5 unbranded prompts × 2 models | 0 | 10 |
| standard | all prompts × 2 to 4 models (+5 Google AI Overview / AI Mode if wanted) | 2 | ~40 to 90 |
| deep | standard + a second run of the 5 most important prompts | 3 | ~60 to 100 |

Models default to the brief's list. For quick depth use `chat_gpt` plus the one the user
cares most about.

## Calls

| Purpose | Path | Notes |
|---|---|---|
| Pick a model | GET `/v3/ai_optimization/{llm}/llm_responses/models` | Free lookup. Use the newest model with `web_search_supported: true`. |
| Live answer | POST `/v3/ai_optimization/{llm}/llm_responses/live` | `{"user_prompt": "...", "model_name": "...", "web_search": true}`. One call is one prompt on one model. |
| Brand vs competitors (dataset) | POST `/v3/ai_optimization/llm_mentions/multi_target_metrics/live` | `{"targets": [{"key": "brand.com", "target": [{"domain": "brand.com"}]}, ...], "platform": "<p>", "location_name": "...", "language_code": "..."}`, with 2 to 10 target sets (the brand and its competitors). Returns counts; turn them into rates yourself. |
| Most-cited domains | POST `/v3/ai_optimization/llm_mentions/top_mentioned_domains/live` | `{"target": [{"keyword": "<topic>"}], "platform": "<p>", "links_scope": "sources", "limit": 10}`. Send all topics in one call. |
| Most-cited pages | POST `/v3/ai_optimization/llm_mentions/top_mentioned_pages/live` | Same body as above. Deep depth only. |
| Google AI Overview (optional) | POST `/v3/serp/google/organic/live/advanced` | `{"keyword": "...", "location_name": "...", "language_code": "...", "depth": 10}`. Read the `ai_overview` item and its `references[]`. One call per keyword. |
| Google AI Mode (optional) | POST `/v3/serp/google/ai_mode/live/advanced` | `{"keyword": "<prompt>", "location_name": "...", "language_code": "..."}`. AI Mode is only available in some countries. Confirm the item fields with `docs_search`. |
| Market check | GET `/v3/ai_optimization/llm_mentions/locations_and_languages` | Free. Use `platform: "chat_gpt"` only for United States English. Every other market uses `"google"`. |

In a live answer, the text is in `items[0].items[]` where `type == "message"`: join its
`sections[].text`. Cited sources are in `sections[].annotations[].url`. `fan_out_queries`
and `search_results` sit on the result itself (`items[0]`), not on the message. Annotations
can be empty even with `web_search: true`; re-send that one call with `noAiMode: true` only
when the answer clearly used the web.

## Steps

1. Check the market with the free lookup, and pick models.
2. Plan the calls for the chosen depth, show the estimate, and wait for a yes (see Spend).
3. Ask each prompt on each model and classify the answer straight away. Keep only the
   classification, the cited URLs and any `fan_out_queries` (the searches the model ran, for
   `query-fan-out`), not the full text. Quote one or two lines only where
   they explain a loss.
4. **Classify** every answer the same way for the brand and each competitor:
   - **Mention:** the name or an alias appears as a whole word.
   - **Citation:** the entity's domain appears in the cited sources, matching the
     registrable domain and ignoring `www.` and paths. Gemini returns
     `vertexaisearch…/grounding-api-redirect` links. Resolve them to the real host if you
     can; otherwise mark Gemini citations as under-measured, not zero.
   - **Prominence:** Named first (the single lead pick), Shortlist (one of several
     recommended), Passing mention (named but not recommended) or Absent.
   - A call that failed twice is *not measured* and is left out of every denominator.
5. Score **core (unbranded) prompts only**, over measured answers:
   - mention rate = mentions ÷ measured answers
   - citation rate = citations ÷ measured answers
   - **Competitors cost no extra calls:** tally them from the same answers. Never re-ask
     prompts per competitor.
6. At standard depth and above, add the dataset calls. They show the wider population, not
   your prompts. If the dataset and live rates differ by more than 20 points, keep the live
   numbers and note the gap. Empty dataset results are normal for niche brands. In that
   case, build the source list from the cited URLs you already have.
7. **Google AI answers** (standard depth and above, if the user wants them): run AI Overview
   and AI Mode for the five most important unbranded prompts or their keywords. Classify
   them with the same rules, as their own "model" rows.
8. **Claims:** list each claim any answer makes about the brand (price, plans, integrations, availability, markets, policies, specs, company) with
   its topic and a short quote. `brand-facts` checks them against the confirmed fact sheet.
9. Find the losses: prompts where a competitor is Named first or on the Shortlist and the
   brand is Absent. For each loss, note the sources that answer cited.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- **Headline:** mention rate, citation rate and the share of answers where the brand is
  Named first, with measured/total answers.
- **Table** of prompt × model with prominence, plus a row per competitor.
- **Top cited sources** for the category, marking the brand's own pages.
- **Three to five fixes, each tied to a loss.** Examples: get listed on a source that is cited
  often, publish a comparison page (`comparison-page`) for a comparison prompt the brand loses,
  or fix a fact the models get wrong (`brand-facts`). Each fix names the prompt it should move.
- **Limits:** this is one sample of non-deterministic answers. A single answer is anecdote,
  and patterns across prompts and models are evidence.

Draw charts or an HTML report only when the user asks.

## Stop if

- DataForSEO returns 401. Say the connection isn't signed in.
- The brief has no core (unbranded) prompts. Run `prompt-builder` first.
- The estimate exceeds the budget. Offer a smaller depth.

## Spend

Keenable is free (rate limited). DataForSEO and Firecrawl charge the user's own accounts, so
the user decides what gets spent:

1. **Plan before paying.** List the paid calls (endpoint × count) for the chosen depth. Look
   up current prices on https://dataforseo.com/pricing/ai-optimization, and show the estimated cost before the first paid call.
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
`citeladder/<domain>/<YYYY-MM-DD>-ai-visibility.md`.

Also save one row per page (columns: url, citations, prompts (the brand's cited pages)) to
`citeladder/<domain>/<YYYY-MM-DD>-ai-visibility-pages.csv`, or attach it to the Project as a file.
`page-explorer` joins these tables; the record alone is too short to join.

```text
CiteLadder run · ai-visibility · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Mention rate (unbranded): <n>% · Citation rate: <n>% · Named first: <n>% · Measured: <m>/<t>
Per model: <model> mention <n>% cite <n>%; ...
Competitors (mention rate): <name> <n>%; ...
Losses: P<id> (<model>): <competitor> named first; ...
Top cited domains: <domain> <count>; ...
Cited brand pages: <url> <count>; ...
Claims: <topic>: "<quote>" (<model>, P<id>); ...
Fan-out: P<id> (<model>): <query>; <query>; ...
```
