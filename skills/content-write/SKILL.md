---
name: content-write
description: Write or refresh a complete page - article, guide, landing or service page, FAQ - grounded in the brand's real facts and the buyer questions the project has measured, so search engines rank it and AI answers can quote it. Decides refresh, expand or merge before creating anything new, leads with the answer, and lists missing facts instead of inventing them. Free with Keenable. Use after a content brief, to draft or rewrite a page, or to refresh a decaying one.
---

# Content write

You write the piece; the project supplies the facts and the demand. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** deciding what a page should cover (`content-brief`), comparisons with named
competitors (`comparison-page`), or reviewing a live page (`page-optimize`).

## Inputs

- The brief from `content-brief`, or the user's target question and page.
- The brand's voice, offers and proof, read from its own pages with Keenable
  `fetch_page_content`; confirmed facts from `brand-facts`.
- The target page's current text, when refreshing.
- The buyer questions it should answer: prompts from the brief, sub-questions from
  `query-fan-out`, queries from `search-performance`.

## Rules

- **Readable first.** If the target page's fetched text is empty, crawlers can't read it.
  The first fix is to serve its text in the HTML; draft copy only if the user asks.
- **Refresh, expand or merge before creating** a near-duplicate. In a rewrite, keep what
  already works and say what each change adds. Restating the page isn't an improvement.
- **Add, don't rewrite** policy, legal, terms and pricing pages unless asked.
- **Lead with the answer,** in the first lines and at the start of each section. Use tables
  for comparable facts, steps for processes, and FAQs only for real questions.
- **Give something beyond a summary:** a hard decision explained, real data, a worked
  example, steps that work.
- **No word counts, keyword density or filler.**
- **No invented facts.** A fact the inputs don't supply goes once into the editorial notes,
  never into the copy as a placeholder.
- **Internal numbers stay internal.** Analytics guide the topic but don't appear in the copy.

## Answer

One document: the title, the proposed URL, the meta title (60 characters or fewer) and
description (155 or fewer), the complete copy with internal links and a call to action, then
editorial notes covering the intent, the refresh or create decision, missing facts, and how to
measure it (which prompts and queries should move).

## Stop if

- The page would duplicate an existing page on the site. Propose the refresh instead.
- The topic needs expertise or facts the inputs don't have, such as medical, legal or
  financial claims. List what a subject expert must supply.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-content-write.md`.

```text
CiteLadder run · content-write · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Page: <title> · URL: <url> · Decision: <refresh|expand|merge|create>
Target prompts and queries: <list> · Missing facts: <n>
```
