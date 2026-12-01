---
name: programmatic-pages
description: Decide whether a repeatable family of pages (locations, integrations, use cases, product types) is worth building, and if so plan a small pilot - real combinations only, a data contract for every field, a template whose sections change with the data, demand checked without double counting, and stop rules before scaling. Free with Keenable, with optional DataForSEO demand. Use for programmatic SEO, location or integration pages, templated pages at scale, or "should we build a page for every X".
---

# Programmatic pages

Each page in the family must give a distinct buyer something one good page couldn't. Most
families fail that test; saying so is a useful result. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** a single page (`content-write`), or choosing topics in general
(`keyword-research`).

## Inputs

- The real data behind each page: the products, locations, integrations or datasets that
  exist. One office doesn't make nationwide local pages, and an unbuilt integration isn't an
  integration.
- Demand for the pattern: `keyword-research` or `search-performance`.
- The pages that already exist, from the sitemap read with Keenable `fetch_page_content`.

## Rules

- **Value comes from row data that changes the page,** not from swapped names. When one
  category page or a tool would serve better, say so.
- **Don't add up the volumes of overlapping variants.** Low volume can still serve a real
  need.
- **Every field has a data contract:** its source, owner, update frequency, and what happens
  when it is missing. Rows without enough verified data stay unpublished.

## Steps

1. State the pattern and the buyer task each page serves.
2. List the real rows, and drop any without verified data.
3. Write the data contract and the template, with sections that appear only when their data
   exists.
4. Pick a pilot of three to five rows, each with its URL, buyer task, data source, unique
   value, and whether it is eligible or blocked.
5. Set the measures (indexing, impressions, citations, conversions after 6 to 8 weeks) and the
   stop rules (for example, fewer than half the pilot pages indexed).

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

The verdict (build a pilot, build one page instead, or don't build), then the data contract,
the template, the pilot table, and the measures and stop rules.

## Stop if

- The rows differ only by a name. Recommend one strong page instead.
- The user wants to publish every row at once. Explain the risk of scaled thin content, and
  keep it to the pilot.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-programmatic-pages.md`.

```text
CiteLadder run · programmatic-pages · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Pattern: <pattern> · Verdict: <pilot|one page|don't build>
Rows: <real>/<proposed> · Pilot: <urls>
Stop rule: <rule> · Check: <date>
```
