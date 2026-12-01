---
name: page-optimize
description: Review one page for search and AI answer readiness - whether it answers the buyer's question directly, gives citable facts, shows proof and authorship, uses the right structure and schema, and can be crawled - and return specific edits ranked by impact. Uses Keenable to read the page for free. Use for "optimize this page", "why isn't this page cited", an AEO or GEO page review, or a content refresh.
---

# Page optimize

The input is a URL and, if possible, the question the page should win. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** sitewide defects (`site-health`, `ai-readiness`), a rewrite (`content-write`), or a brief for a new page (`content-brief`).

## Calls (free)

- Keenable `fetch_page_content` with the URL and `max_age_hours: 0` to read the live page.
  It returns markdown with the title and description, not the raw HTML. For schema, the
  canonical, `noindex` and Open Graph, use Firecrawl `firecrawl_scrape` with the `rawHtml`
  format (paid credits: ask first) or the assistant's own shell or code tool. Without either,
  mark those checks not measured rather than guessing.
- Keenable `search_web_pages` for the target question, then `fetch_page_content` on the two
  or three pages that win it, for comparison.
- `https://<domain>/robots.txt`, read through `fetch_page_content`.

## Checklist

Score each item as pass, weak or fail, and give the evidence from the page.

**Answer**
- The page answers its main question in the first 100 words, in plain language.
- Each section opens with its point. The headings read as questions or clear claims.

**Citable facts**
- The page has specific numbers, definitions, prices, steps and comparisons with sources.
  It isn't only adjectives.
- Key facts appear in text, not only inside images, tabs or scripts.

**Proof and trust**
- A named author or owner with relevant expertise, and a date (published or updated).
- First-party evidence: data, examples, customers, screenshots described in text.
- Claims match what third parties say. Flag any claim that contradicts reviews.

**Structure**
- One H1 and a logical heading order. Short paragraphs, lists and tables where they help.
- A title of 60 characters or fewer and a meta description of 155 or fewer, both tied to the
  question.
- Schema that matches the page type and the visible content.
- Internal links to related pages, and links in from them.

**Access**
- robots.txt allows the AI crawlers: GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot,
  Claude-SearchBot, PerplexityBot, Google-Extended and Bingbot. Write down what is blocked
  and whether the block looks intended.
- The main content shows without JavaScript. If the fetched text is nearly empty but the
  page looks full in a browser, rendering is a risk.
- The canonical tag points to this page. The page isn't set to `noindex`.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- **Verdict** in one line, and the three edits that matter most.
- **All edits**, ranked by impact: what to change, where, and the new text written out where
  that's practical. Each edit is tied to a failed check.
- **Compared to the winners:** what they have that this page lacks.

## Stop if

- The page is `noindex`, blocked or redirected. Confirm that this is unintended before suggesting edits.
- The page needs login or shows a bot wall. Ask for its text.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-page-optimize.md`.

```text
CiteLadder run · page-optimize · <domain> · <YYYY-MM-DD>
Market: <country, language> · Spend: <calls, est. cost>
URL: <url> · Question: <target>
Fails: <check>; ... · Weak: ...
Top edits: ...
```
