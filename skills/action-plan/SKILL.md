---
name: action-plan
description: Turn CiteLadder findings into a short, prioritized plan - the few actions most likely to improve AI visibility and search, with owner, effort, the evidence behind each, and how to check it worked. Reads the run records already in the project; no paid calls. Use for "what should we do next", a roadmap, priorities, or a report for a client or boss.
---

# Action plan

## Inputs

Use the run records in the project: `ai-visibility`, `competitor-research`,
`voice-of-customer`, `keyword-research`, `site-health`, `page-optimize`,
`backlink-gap`, `search-performance`, `ai-traffic`, `crawl-logs` and `page-explorer`.
`page-explorer` segments are the best page-level input when they exist. If key evidence is missing, name the skill that would supply it and its
cost, and plan with what's there.

## Prioritize

1. **Unblock first.** Fix anything that stops crawling, indexing or AI crawler access
   (`site-health` blocking defects, and `crawl-logs` errors or blocks served to bots). Then
   fix pages that earn traffic or citations but are broken (`page-explorer`). Nothing else counts until these are fixed.
2. **Then losses with a clear cause:**
   - prompts where a competitor wins on sources the brand can reach (get listed, earn the
     mention)
   - prompts with no good brand page (write or refresh one with `content-brief`)
   - facts the AI models get wrong (fix the source, publish the correct fact clearly)
3. **Then demand:** striking-distance and low-CTR queries (`search-performance`), and
   keyword clusters with high demand, good fit and winnable difficulty.

Score each action by impact (how many prompts, models or keyword volume it touches), by
confidence (strength of evidence) and by effort (hours, and who does it). Keep five to
eight actions at most.

## Each action

- **What:** a specific change, such as "Publish a /vs/<competitor> page that answers P4 and
  P7", not "improve content".
- **Why:** the evidence, with the run and date.
- **Owner and effort:** content, engineering, PR or product; S, M or L.
- **Check:** which prompts, pages or metrics should move, and when to run `change-review`
  to verify it.

## Answer

A ranked table of actions, then one paragraph that a busy reader can act on. If the user
asks for a report, produce it as a document or HTML page with the same facts, and no new
claims.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-action-plan.md`.

```text
CiteLadder run · action-plan · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Actions: 1) <what> (<owner>, <effort>, check: <metric> by <date>); ...
```
