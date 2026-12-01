---
name: ai-shelf
description: See which products AI shopping answers recommend for a store's categories - which of its products are named, ranked first, priced correctly and linked to which merchants, and which competitor products win instead - using the product catalog and DataForSEO answers from ChatGPT, Gemini, Perplexity and Google AI Mode. Use for ecommerce AI visibility, "does ChatGPT recommend our products", product prompts, or AI shopping results.
---

# AI shelf

AI answers to shopping questions name specific products. This skill measures the store's
products on that shelf, product by product. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** brand-level mention and citation rates (`ai-visibility`), or a store without a
product catalog (use `ai-visibility` instead).

## Inputs

- The catalog: a product feed, a CSV from the user, or product URLs from the sitemap, with
  name, brand, price and currency, and URL.
- Product prompts from `prompt-builder`: core prompts for each product category ("best
  trail running shoes for wide feet").

## Depth

| Depth | Answers | Typical calls |
|---|---|---|
| quick | 5 category prompts × 2 models | 10 |
| standard | all category prompts × 2 to 4 models, plus Google AI Mode | ~40 to 80 |
| deep | standard, run twice | ~80 to 160 |

Use the live answer calls described in `ai-visibility`. The ChatGPT LLM Scraper (POST
`/v3/ai_optimization/chat_gpt/llm_scraper/live/advanced`) shows the consumer app, including
product cards when ChatGPT shows them; confirm the fields with `docs_search`.

## Steps

1. **Extract every product named** in each answer: product, brand, position in the answer,
   any price mentioned, and the merchant domains linked.
2. **Match** products to the catalog by name and brand. Unmatched products from other brands
   are competitor products: a signal, not an approved competitor list.
3. **Per product:**
   - **visibility** = answers that name it ÷ measured answers in its category
   - **win rate** = answers that name it first ÷ answers that name it
   - **average position** when named

   A product named often but rarely first has a ranking problem, not a discovery problem.
4. **Price check.** A mentioned price far from the catalog price is a possible misstatement.
   Check the product page before calling it an error.
5. **Merchants.** Note where answers send shoppers. A marketplace can win the answer for the
   store's own product.
6. **Next step per product:** fix product facts on the page (price, availability, GTIN, specs,
   reviews in text and markup, see `ai-readiness`), get onto the sources the answers cite
   (`backlink-gap`), or fix the listing on the marketplace that wins.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- A table of the products that matter: visibility, win rate, position, price check, top
  merchant.
- The competitor products winning each category, and the sources cited.
- The next step per product, and which prompts to re-measure.

## Stop if

- There's no catalog and the user can't supply one. Say so, and run `ai-visibility` instead.
- An estimate exceeds the budget. Offer a smaller depth.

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
`citeladder/<domain>/<YYYY-MM-DD>-ai-shelf.md`.

```text
CiteLadder run · ai-shelf · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Categories: <n> · Answers measured: <m>/<t>
Products: <name> vis <n>% win <n>% pos <n>; ...
Competitor products winning: <name> (<brand>) <n>%; ...
Price checks: <product>: said <price>, catalog <price>; ...
```
