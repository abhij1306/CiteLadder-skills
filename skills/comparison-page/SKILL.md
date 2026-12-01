---
name: comparison-page
description: Write an honest comparison page - "X vs Y", "X alternatives" or "best X for Y" - that helps a buyer decide, with the same criteria for every option, dated and sourced facts, prices kept with currency and billing period, and a "choose this if" verdict for each option including the brand's real limits. Uses the fact sheet, competitor research and how AI answers compare the options today. Free with Keenable. Use for comparison, versus or alternatives pages, or when AI answers recommend a competitor over the brand.
---

# Comparison page

A comparison page is one of the pages AI answers cite most for "X vs Y" and "alternatives"
prompts. It only earns that if a buyer who picks the competitor still feels fairly treated.
Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** researching competitors from scratch (`competitor-research`), or other page
types (`content-write`).

## Inputs

- The brand's confirmed facts (`brand-facts` sheet) and the competitor facts from
  `competitor-research`. Fill gaps by reading each competitor's pricing and product pages
  with Keenable `fetch_page_content`, and date every fact.
- How AI answers compare the options today: `ai-visibility` answers for the comparison
  prompts, with what they praise and criticize.
- The comparison searches buyers make, from `search-performance` or `keyword-research`
  ("X vs Y", "X alternatives", "best X for Y").

## Rules

- **Same criteria for every option,** chosen by what matters to the buyer, never trivial
  ones the brand happens to win.
- **Prices keep their currency, billing period and add-ons.** An unknown is "not published",
  never "missing", "free" or "worse".
- **A verdict per option:** "Choose X if…", including when the brand is the wrong fit.
  Without evidence for a verdict, give the factual table and conditional guidance.
- **Attribute opinions.** Reported experiences cite their source ("reviewers on G2 say…").
- **No claims about a competitor that its own pages or a dated source don't support.**

## Steps

1. Pick the page type and the buyer it serves; check the site for an existing comparison page
   to refresh before writing a new one.
2. Build the fact table: option × criterion, each cell with its source and date.
3. Write the page: a title that matches the search, a decision summary in the first lines,
   the table, the differences that matter, "choose each if", and an honest call to action.
4. Add FAQ answers only for real questions from the searches or AI answers.

## Answer

The complete page (title, meta title and description, copy with the table), then editorial
notes: each claim with its source and date, facts to recheck before publishing, and the
prompts and searches the page should move.

## Stop if

- A key competitor fact can't be verified. Leave it out of the table, and list it in the
  notes.
- The user wants a verdict the evidence doesn't support. Explain why the page will lose trust
  and citations, and offer conditional guidance instead.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-comparison-page.md`.

```text
CiteLadder run · comparison-page · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Page: <type> · <options> · URL: <existing or proposed>
Criteria: <list> · Facts unverified: <n>
Target prompts and searches: <list>
```
