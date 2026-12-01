---
name: ai-readiness
description: Check whether AI search engines and agents can reach, read and quote a site - robots.txt rules for each AI crawler by purpose (search, user fetch, training), content in the server HTML, answer-first structure, entity and trust signals, dates, structured data that is valid and matches the page, product and listing facts, and optional llms.txt - scored per check and page type, with fixes an engineer can ship. Free with Keenable. Use for AEO or GEO readiness, "can ChatGPT read our site", AI agent readiness, or AI crawler access.
---

# AI readiness

Being allowed in and being quotable are different. This skill checks both on a sample of
pages, by template. A pass here makes citation possible, not certain. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** crawl and index defects such as status codes, canonicals and sitemaps
(`site-health`), or edits to one page's content (`page-optimize`).

## Calls (free)

Keenable `fetch_page_content` with `max_age_hours: 0` for `/robots.txt`, `/llms.txt` and up
to 20 pages per call. Pick pages by template: home, two product or service pages, pricing, a
category page, two articles. A wider sample can use `site-health` standard depth.

Keenable returns each page as markdown plus its title, description and author;
`output_format: "json"` adds those fields, not the raw HTML. It can't show JSON-LD, canonical,
robots meta or Open Graph tags, so check the Identity, Structured data, Products and Sharing rows with Firecrawl `firecrawl_scrape` and the
`rawHtml` format (paid credits: estimate and ask first), or with the assistant's own shell or
code tool fetching the HTML. Without either, mark them **not measured**; never report a tag as
missing because Keenable didn't show it.

## Crawler access

Read robots.txt for each bot at the root and at each sampled URL: **allowed**,
**restricted** (some URLs blocked), **blocked**, or **unknown** (robots.txt unreadable).

| Purpose | Bots | Blocking it means |
|---|---|---|
| Search | Googlebot, Bingbot, Applebot | Out of search, and out of most AI answers built on it |
| AI search | OAI-SearchBot, Claude-SearchBot, PerplexityBot | Not cited in that assistant's search answers |
| User fetch | ChatGPT-User, Claude-User, Perplexity-User | The assistant can't open the page when a user asks |
| Training | GPTBot, ClaudeBot, Google-Extended, Applebot-Extended | Left out of model training; search answers are unaffected |

Respect the owner's policy: blocking training bots is a valid choice, not a defect. Flag
blocks on search, AI search or user-fetch bots when the owner wants AI visibility. A firewall
that returns 403 to bots doesn't show in robots.txt; `crawl-logs` can confirm it.

## Page checks

| Area | Check | Severity |
|---|---|---|
| Readable | The main content is in the server HTML, not built by JavaScript | blocker |
| Structure | Headings don't skip levels; each question heading is followed by its answer; FAQ answers are in the HTML; no wall-of-text paragraphs; enough text to answer | material to improvement |
| Identity | Organization markup with name and URL, and sameAs links to its profiles | material |
| Trust | The home page links to about, contact and policies; articles show a named author with a profile and cite sources | material |
| Freshness | Articles show a published or updated date, recent enough for the topic | material |
| Structured data | Present, parses as JSON, has the required properties for the page type, and its names match the visible title or H1 | blocker if invalid on a key template |
| Products | Name, brand, price with currency, availability, variants, a dated offer, and a SKU, GTIN or MPN | material |
| Listings | Category pages state their purpose and link each item with a label | material |
| Sharing | Open Graph tags with og:url equal to the canonical, and a Twitter card | improvement |
| llms.txt | Present or not | report only |

`llms.txt` and Markdown copies of pages are optional, and no major engine requires them.
Report them, but never count their absence as a defect.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- Crawler access table: bot, purpose, root access, sampled URLs blocked, and whether the
  block looks intended.
- Each check: pages passing and failing, by page type.
- Fixes by severity: the template, example URLs, the evidence (the tag, line or header), and
  the change an engineer can make. A shared template behind many failures is a hypothesis to
  verify on the live site.

## Stop if

- robots.txt blocks every bot, or the home page is noindex. Report that first and plainly.
- The pages return a bot wall or a login. Say what was readable, and ask for another route.
- No raw-HTML route is available. Report the markup rows as not measured, and score only the
  rest.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-ai-readiness.md`.

Also save one row per page (columns: url, template, failing_checks) to
`citeladder/<domain>/<YYYY-MM-DD>-ai-readiness-pages.csv`, or attach it to the Project as a file.
`page-explorer` joins these tables; the record alone is too short to join.

```text
CiteLadder run · ai-readiness · <domain> · <YYYY-MM-DD>
Market: <country, language> · Spend: <calls, est. cost>
Pages checked: <n> (<templates>)
Bots blocked: <bot> (<purpose>, <intended|unclear>); ...
Failing: <check> <failing>/<checked>; ...
llms.txt: <present|absent>
```
