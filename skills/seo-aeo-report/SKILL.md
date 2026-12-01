---
name: seo-aeo-report
description: Produce the CiteLadder SEO and AEO report - one end-to-end, client-ready HTML report (printable to PDF) that covers AI visibility, citation sources, competitors, search performance, traffic and AI referrals, AI crawler activity, technical health, opportunities and next actions, built from the project's run records with a fixed structure and optional white-label branding. Use for a monthly or client report, an SEO/AEO/GEO audit report, a QBR, or a prospect audit.
---

# CiteLadder SEO and AEO report

The report uses only numbers that are already in run records or tool output. It adds no new
claims. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** deciding priorities (`action-plan`), or new measurements (run the source skills first).

## Plan the report

1. **Purpose.**
   - **Client or internal (monthly):** use every section the data allows, plus trends
     against the previous report.
   - **Prospect audit:** outside-in only (AI visibility, competitors, citation sources,
     technical health, opportunities), because there is no Search Console or GA4 access.
2. **Branding.** Ask for the report owner's name, an optional logo URL and an optional brand
   color. The default is CiteLadder green `#14532d`.
3. **Collect the inputs.** Find the newest run record for each skill in the section table
   below. If a record is missing or older than the report period, list it with the skill to
   run and its estimated cost. The user picks what to run. Nothing runs without a yes.
4. **Find the previous report** for this domain (its run record) to show trends. Compare
   like for like only (see `change-review`).

## Fixed structure

Section titles and their order never change, so reports from different months match. Leave
out a section that has no data, and list it under Methodology as "not included" with the
reason.

| # | Section | From | Key content |
|---|---|---|---|
| 1 | Summary | all | Six KPI tiles, three wins, three risks, the top three actions |
| 2 | AI visibility | `ai-visibility` | Mention, citation and named-first rates, by model, by prompt, losses |
| 3 | Answer accuracy | `brand-facts` | Accuracy with its counts, wrong claims with the correct fact and source, tone |
| 4 | Citation sources | `ai-visibility`, `backlink-gap` | Most-cited domains and pages, the brand's own pages, sources to earn |
| 5 | Competitors | `competitor-research`, `ai-visibility` | AI mention rate, positioning, recent moves |
| 6 | Search performance | `search-performance` | Clicks, impressions, CTR, position, branded split, AI feature impressions, top movers |
| 7 | Traffic and AI referrals | `ai-traffic` | AI sessions by assistant, organic, landing pages, conversions |
| 8 | AI crawler activity | `crawl-logs`, `site-health` | Verified hits by bot, blocks, errors, key pages not fetched |
| 9 | Technical health | `site-health`, `ai-readiness` | Blocker and material defects by template, AI crawler access, readiness checks |
| 10 | Pages | `page-explorer` | Segment counts and the top pages to act on |
| 11 | Opportunities | `keyword-research`, `query-fan-out`, `voice-of-customer`, `content-brief` | Clusters to target, sub-questions with no page, buyer language, pages to write or refresh |
| 12 | Next actions | `action-plan` | Five to eight actions with owner, effort and check |
| 13 | Methodology | all | Sources and windows, models, sample sizes, what wasn't measured, spend |

The six KPI tiles are AI mention rate, AI citation rate, organic clicks, AI referral
sessions, verified AI crawler hits and blocker defects (from `site-health` and
`ai-readiness`). Show each with its change since the
last report, or "new" if there is no earlier value. Show a missing source as "not
connected", never as 0.

## Build it

- Start from `references/report-template.html`: one self-contained file with inline CSS
  and print styles. Charts are inline SVG or CSS bars. It loads no external scripts, fonts
  or images except the optional logo URL.
- Fill each section from the run records. Every table gives its source and window in a
  caption. Use the same number formats throughout: percentages to whole numbers, and
  thousands separated.
- The commentary is short and specific. Each paragraph points to a number shown in the
  report.
- **Where the report goes:**
  - Claude.ai: an artifact.
  - ChatGPT: canvas or a downloadable file.
  - Claude Code or Codex: `citeladder/<domain>/<YYYY-MM>-report.html`.

  The user can print it to PDF from the browser.
- Also give a markdown summary of sections 1 and 12 for email or chat.

## Rules

- No new data inside the report. If a number isn't in a run record or tool output, it isn't
  in the report.
- Keep each finding's evidence label (**measured**, **seen** or **inferred**) and each fix's
  rank (**blocker**, **material**, **improvement** or **verify**) from its run record.
- Keep the sample size and the "not measured" counts visible. The AI answer sample is a
  snapshot, and the report says so in Methodology.
- White-label means the owner's name and color. Keep the source credits (DataForSEO, Google,
  Keenable) in Methodology.

## Stop if

- A section's data is older than the report period. List it under Methodology; don't present it as current.
- The user asks for a number that isn't in a run record. Run the skill that measures it, or leave it out.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-seo-aeo-report.md`.

```text
CiteLadder run · seo-aeo-report · <domain> · <YYYY-MM-DD>
Market: <country, language> · Spend: <calls, est. cost>
Period: <month or window> · Purpose: <client|internal|prospect> · Sections: <list>
KPIs: AI mention <n>% · AI citation <n>% · Clicks <n> · AI sessions <n> · Verified AI hits <n> · Blocking defects <n>
Not included: <section: reason>; ...
```
