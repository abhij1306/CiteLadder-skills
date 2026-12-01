---
name: voice-of-customer
description: Find what buyers actually say about a brand, its competitors and the problem they solve - pains, desired outcomes, objections, switching triggers and the exact words they use - from Reddit, forums, review sites, communities and Q&A, using the free Keenable search MCP. Use for voice of customer, customer research, review mining, "what do people say about us", messaging research, or before writing copy.
---

# Voice of customer

This skill uses Keenable only and has no paid calls. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** what AI answers say about the brand (`brand-facts`), or competitor facts (`competitor-research`).

## Where to look

Run focused `search_web_pages` queries, at most five at once. Pass the domain written as `site:` below in the
`site` parameter, not in the query text, and use `published_after: "365d"` to keep the findings current.

| Source | Example query |
|---|---|
| Reddit | `site:reddit.com <category> recommendations`, `site:reddit.com <brand>` |
| Review sites | `site:g2.com <brand> reviews`, `site:capterra.com`, `site:trustpilot.com` |
| Communities and Q&A | `site:news.ycombinator.com <category>`, `site:quora.com`, `site:stackoverflow.com`, niche forums |
| Comparisons and complaints | `<competitor> alternatives`, `switched from <competitor>`, `<brand> problems` |
| App stores and YouTube | `site:apps.apple.com <brand>`, `site:youtube.com <brand> review` (use the descriptions and comments) |

Then call `fetch_page_content` on the threads and review pages that have the most
substance, up to 20 URLs per call. For long threads, pass a `prompt` that extracts buyer
statements rather than raising `max_chars`.

## Depth

| Depth | Searches | Pages read |
|---|---|---|
| quick | 8 to 10 | ~20 |
| standard | 15 to 20 | ~40 |
| deep | 30+, including each competitor | ~80 |

Keenable allows about 1,000 calls an hour without a key. If you hit the limit, wait the
time it states and then retry.

## Steps

1. Build the query list from the brief: the brand, each competitor, the category and the
   problem in buyers' words.
2. Search, choose the pages written by real buyers, and read them. Skip vendor blog posts
   and SEO listicles: they are not the customer's voice.
3. Pull statements into five buckets: **pains**, **desired outcomes**, **objections and
   fears**, **switching triggers** (why people leave a product) and **decision criteria**.
   Keep the buyer's exact words, attributed to a source URL and a date.
4. Count how often each theme appears across different sources. A theme from one post is
   only an anecdote. Note whether the theme is about the brand, a competitor or the
   category in general.

## Rules

- Quote buyers verbatim, and keep quotes short. Don't paraphrase a quote and present it as
  if it were the buyer's words.
- Show the number of sources behind each theme. Don't rank a theme that has only one source.
- Keep praise and complaints about the brand separate from those about competitors.
- Don't store personal data beyond the public username already shown on the page.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- The top themes per bucket, each with its source count and two or three quotes with links.
- **Words buyers use**, set next to the words the brand uses on its site.
- What it means for the brand: messaging to adopt, objections to answer on the site,
  content to write and prompts to add to `ai-visibility`.

## Stop if

- Quotes carry personal data (names, usernames tied to complaints). Anonymize them.
- Fewer than five threads or reviews are found. Say the signal is weak.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-voice-of-customer.md`.

```text
CiteLadder run · voice-of-customer · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Sources read: <n> pages from <n> sites
Top pains: <theme> (<n> sources); ...
Switching triggers: ...
Buyer words to adopt: ...
```
