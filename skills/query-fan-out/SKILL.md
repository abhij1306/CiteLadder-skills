---
name: query-fan-out
description: Find the web searches AI assistants run behind a buyer prompt (query fan-out), which of them name the brand or competitors, what they retrieve, and whether the brand's site has a page that answers each one - then list the sections and pages to add. Reuses the fan-out queries saved by ai-visibility, or asks DataForSEO for new answers. Use for query fan-out, "what does ChatGPT search for", sub-question coverage, or why a page isn't cited for a prompt.
---

# Query fan-out

Before answering, AI assistants with web search break a prompt into several searches. A brand
whose pages answer those searches is far more likely to be cited. This skill collects the
searches, maps each one to the brand's best page, and lists the gaps. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** writing the prompts (`prompt-builder`), mention and citation rates
(`ai-visibility`), or keyword volumes (`keyword-research`).

## Get the searches

1. **Reuse first.** The `ai-visibility` run record keeps the fan-out queries per prompt and
   model. Use those when they exist.
2. **New answers.** ChatGPT answers from `api_request` POST
   `/v3/ai_optimization/chat_gpt/llm_responses/live` (`web_search: true`) carry
   `fan_out_queries` and `search_results`. The ChatGPT LLM Scraper
   (POST `/v3/ai_optimization/chat_gpt/llm_scraper/live/advanced` with `keyword`,
   `location_name` and `language_code`) does the same for the consumer ChatGPT app. Use the
   free `docs_search` tool to confirm where the field sits before the first paid call.
3. **Record each answer's state** honestly: *searches shown*, *searched but not shown*
   (the model searched and didn't disclose the queries), *no search*, or *unavailable*.
   Most engines other than ChatGPT don't show their searches. That is unknown, never zero.
4. **No DataForSEO?** Write the likely sub-questions (criteria, price, alternatives, reviews,
   comparisons, fit for the buyer's situation) and label every one a *hypothesis*.

## Depth

| Depth | Prompts | Paid calls |
|---|---|---|
| quick | the fan-out already saved by `ai-visibility` | 0 |
| standard | the 5 most important unbranded prompts, ChatGPT | 5 |
| deep | all unbranded prompts, ChatGPT, run twice (searches change between runs) | 2 × prompts |

## Steps

1. **Count.** Normalize the queries (lowercase, trim) and count how often each appears
   across prompts, models and runs. Mark the queries that name the brand or a competitor.
2. **Group** the queries under each prompt by sub-question, such as price, a competitor
   comparison, "for <audience>", or setup.
3. **Map to the site.** For each group, find the brand's best page with Keenable
   `search_web_pages` restricted to the site, then read it with `fetch_page_content`. Grade
   it **covered** (answered directly, in the page text), **partial** or **missing**.
4. **See who wins it.** From `search_results`, or a Keenable search for the query, note the
   domains retrieved. Competitor and review sites that appear often belong in
   `backlink-gap`.
5. **Plan the fix.** Cover a sub-question on the page where it belongs: a new section or a
   short answer on an existing page first, a new page only for a distinct buyer job. Never
   make one page per query variation; that is scaled thin content. Queries that name a
   competitor point to a `comparison-page`.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- Per prompt: the searches with counts and engines, the coverage grade and the best page.
- **Build list:** section or page, the sub-questions it answers, the prompts it should move.
- The state counts (shown, not shown, no search, unavailable), so readers see how much was
  observable.

## Stop if

- Every answer is *searched but not shown* or *unavailable*. Say fan-out isn't observable
  for these engines, and offer the hypothesis route.
- The site can't be searched or read. Ask for the key URLs.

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
`citeladder/<domain>/<YYYY-MM-DD>-query-fan-out.md`.

```text
CiteLadder run · query-fan-out · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Prompts: <n> · Searches: <n> (shown <n>, not shown <n>, no search <n>, unavailable <n>)
Top searches: <query> <count>; ...
Coverage: covered <n> · partial <n> · missing <n>
Build: <page or section>: <sub-questions>; ...
```
