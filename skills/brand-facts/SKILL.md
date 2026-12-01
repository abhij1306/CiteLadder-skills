---
name: brand-facts
description: Check whether AI answers get a brand's facts right and how they talk about it - build a fact sheet from the brand's own pages (pricing, plans, integrations, availability, markets, policies, specs, company), check each claim ChatGPT, Gemini, Perplexity, Claude and Google AI make against it, score accuracy, read praise and criticism by theme against competitors, and give one fix per error. Reuses ai-visibility answers, or runs brand prompts through DataForSEO. Use for answer accuracy, "is ChatGPT wrong about us", brand perception, or reputation in AI answers.
---

# Brand facts

Accuracy and tone are different: a negative answer can be correct, and a glowing one wrong.
This skill measures both, and never calls a claim wrong without a confirmed fact to prove it.
Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** whether the brand is mentioned at all (`ai-visibility`), or what buyers say in
reviews and forums (`voice-of-customer`).

## Fact sheet

Build it once and update it when the business changes. Keep it in the Project, or in Claude
Code or Codex at `citeladder/<domain>/facts.md`.

| Topic | Examples |
|---|---|
| pricing, plans | price per plan, currency, billing period, free tier or trial |
| integrations, specs | what it connects to, limits, materials, sizes |
| availability, markets | where it sells or ships, languages, stock |
| policies | returns, refunds, cancellation, security and compliance |
| company | founded, headquarters, ownership, size |

Each fact is one plain statement with its source URL on the brand's site, read with Keenable
`fetch_page_content`. A fact is *draft* until the user confirms it. Check only topics that
have confirmed facts.

## Depth

| Depth | Answers | Paid calls |
|---|---|---|
| quick | the claims already in the latest `ai-visibility` run record | 0 |
| standard | brand and comparison prompts × 2 models | ~10 to 20 |
| deep | brand and comparison prompts × 4 models, plus Google AI Mode | ~30 to 50 |

New answers use the same live calls as `ai-visibility` (`api_request` POST
`/v3/ai_optimization/{llm}/llm_responses/live` with `web_search: true`). If the brief has
no brand or comparison prompts, run `prompt-builder` for brand prompts first.

## Steps

1. **Extract claims.** From each answer, list every claim about the brand with its topic and
   a short quote. Skip hedged or vague claims.
2. **Verdict per claim:**
   - **supported:** a confirmed fact agrees.
   - **contradicted:** a confirmed fact disagrees, and you are sure. If you aren't, it is
     inconclusive.
   - **inconclusive:** a related fact exists, but it neither confirms nor contradicts.
   - **not covered:** no fact on that topic. List these as facts to add to the sheet.
3. **Accuracy** = supported ÷ (supported + contradicted). Always show the counts behind it,
   including inconclusive and not covered.
4. **Tone.** For each answer that describes the brand: positive, neutral, negative or mixed;
   the themes of praise and criticism in a few words each ("pricing", "support"); any advice
   against the brand ("consider X instead"); and the sources cited next to criticism. Compare
   each theme with how the same answers treat competitors before calling it a weakness, and
   weigh it by how many answers raise it, not by the sharpest quote. With fewer than five
   answers describing the brand, say the sample is thin.
5. **One fix per problem:** correct an owned page (state the fact plainly, in text, with a
   date), ask a third-party source that the answer cites to correct it, or advise on a cause
   outside the site, such as pricing, reviews or a missing feature.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- **Headline:** accuracy with its counts, and the tone split.
- **Errors:** each contradicted claim with the model, the quote, the correct fact and its
  source, the page the answer cited, and the fix.
- **Themes:** praise and criticism with counts, compared with competitors.
- **Facts to add:** topics that answers discuss but the sheet doesn't cover.

## Stop if

- The `ai-visibility` record has no claims (common after a quick run, which asks only
  unbranded prompts). Say so, and offer standard depth with its estimate.
- No fact is confirmed yet. Show the draft sheet and ask the user to confirm it first.
- DataForSEO returns 401. Say the connection isn't signed in, and offer quick depth.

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
`citeladder/<domain>/<YYYY-MM-DD>-brand-facts.md`.

```text
CiteLadder run · brand-facts · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Accuracy: <n>% (supported <s>, contradicted <c>, inconclusive <i>, not covered <nc>)
Tone: positive <n> · neutral <n> · negative <n> · mixed <n> · Answers: <n>
Errors: <claim> (<model>): correct: <fact>; ...
Criticism themes: <theme> <count>; ...
```
