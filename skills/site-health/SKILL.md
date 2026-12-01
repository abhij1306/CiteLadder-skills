---
name: site-health
description: Find the technical defects that stop a site being crawled, indexed or cited by search engines and AI assistants - AI crawler access, robots and sitemaps, status codes, canonicals, noindex, redirects, thin or JavaScript-only pages, missing titles and schema - on a sample of pages, with Keenable for free and Firecrawl or DataForSEO On-Page for a wider crawl. Use for a technical SEO audit, site health, crawlability, indexability, or "can AI crawlers read our site".
---

# Site health

Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`. Report only defects, not "nice to haves".

**Not for:** whether AI engines can read and quote pages (`ai-readiness`), or one page's content (`page-optimize`).

## Depth

| Depth | Pages | Tools | Paid calls |
|---|---|---|---|
| quick | robots.txt, sitemap and 10 key pages | Keenable | 0 |
| standard | ~50 pages sampled from the sitemap or a map | Firecrawl `map` + `scrape`, or DataForSEO `instant_pages` | ~50 pages |
| deep | ~200 pages + Lighthouse on 3 key templates | as standard + DataForSEO Lighthouse | ~200 pages + 3 |

Pick pages by template: home, top product or service pages, pricing, blog index, two or
three articles, and documentation. One defect in a template usually repeats on every page
that uses it.

## Calls

- **Keenable (free):** `fetch_page_content` for `/robots.txt`, `/sitemap.xml` and
  up to 20 pages per call, with `max_age_hours: 0` for live reads. It returns markdown with
  the title and description, not status codes, headers or raw HTML: at quick depth, mark
  status codes, redirects, canonicals, `noindex` and schema **not measured** unless the
  assistant's own shell or code tool can fetch the HTML and headers.
- **Firecrawl (paid credits):** `firecrawl_map` to list URLs, which is cheap compared with a
  crawl. Then `firecrawl_scrape` the sample, with formats `["markdown"]` and the metadata
  it returns: status code, title, description, canonical, robots. Don't use `firecrawl_crawl`
  unless the user asks for it: it bills every page.
- **DataForSEO (paid):** `api_request` POST `/v3/on_page/instant_pages` with
  `{"url": "..."}`, one page per task. It returns status, meta, headings, canonical and
  checks. For Lighthouse, POST `/v3/on_page/lighthouse/live/json` with
  `{"url": "...", "for_mobile": true}`: category scores are 0 to 1, and timings are in
  `audits.*.numericValue` in milliseconds.

## Checks

| Area | Defect |
|---|---|
| AI and search access | robots.txt blocks Googlebot or Bingbot, or a firewall or bot wall returns 403 to crawlers. Rules for each AI crawler by purpose are in `ai-readiness`. |
| Discovery | No sitemap, the sitemap lists non-200 or noindex URLs, or key pages are missing from it. |
| Indexability | Key pages have `noindex`, a canonical that points elsewhere, redirect chains, or 4xx/5xx status. |
| Rendering | The main content is missing from the fetched text because it needs JavaScript to render. |
| Basics | Missing or duplicate titles and descriptions, no H1, thin pages. |
| Structured data | Schema is missing, or doesn't match the visible content, on product, article and FAQ templates. |
| Speed (deep) | Lighthouse performance below 50 on mobile, or LCP above 4 s, on a key template. |

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- Defects grouped by that scale: **blocker** (blocks indexing or AI access), **material**
  (hurts ranking or citation), **improvement** (minor).
- For each defect: the affected template, example URLs and a count, the evidence (the header,
  tag or line), and the fix in terms an engineer can implement.
- What was checked and what wasn't: the sample size and the tools used.

## Stop if

- robots.txt blocks everything, or the home page is `noindex`. Report it first and plainly.
- A wider crawl would exceed the budget. Offer quick depth.

## Spend

Keenable is free (rate limited). DataForSEO and Firecrawl charge the user's own accounts, so
the user decides what gets spent:

1. **Plan before paying.** List the paid calls (endpoint × count) for the chosen depth. Look
   up current prices on https://www.firecrawl.dev/pricing and https://dataforseo.com/pricing/on-page, and show the estimated cost before the first paid call.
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
`citeladder/<domain>/<YYYY-MM-DD>-site-health.md`.

Also save one row per page (columns: url, template, defects) to
`citeladder/<domain>/<YYYY-MM-DD>-site-health-pages.csv`, or attach it to the Project as a file.
`page-explorer` joins these tables; the record alone is too short to join.

```text
CiteLadder run · site-health · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Pages checked: <n> (<tools>)
Blocker: <defect> (<n> pages); ...
Material: ...
AI crawlers blocked: <list or none>
```
