---
name: ai-traffic
description: Measure visits that AI assistants send to a site - ChatGPT, Perplexity, Claude, Gemini, Copilot and others - with landing pages, engagement and conversions, alongside organic search, from Google Analytics 4 through the official GA4 MCP or an export. Use for AI referral traffic, "how much traffic does ChatGPT send us", GA4 analysis, or the traffic section of a report.
---

# AI traffic

Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

This uses the user's own Google Analytics 4 connection. Detect it by its tools, not by its name: any
server that does the job works. If none is connected, accept an export file instead (CSV or
XLSX), which the assistant can read with its code tool.

**Not for:** search clicks and impressions (`search-performance`), or bot visits (`crawl-logs`).

## Connect GA4

Google's official server is read-only and runs locally, with Google Application Default
Credentials that have the `analytics.readonly` scope:

```text
claude mcp add analytics-mcp --scope user \
  -e GOOGLE_APPLICATION_CREDENTIALS=<path> -e GOOGLE_CLOUD_PROJECT=<project> \
  -- pipx run analytics-mcp
```

Its tools include `get_account_summaries` and `run_report`. Hosted GA4 connectors also
work. Without a connector, ask the user for an Explore export with these dimensions:
session source, landing page and date.

## Reports to run

With `run_report` on the property ID from the brief, cover the last 28 days and the 28 days
before:

| Question | Dimensions | Metrics | Filter |
|---|---|---|---|
| AI referrals by source | `sessionSource` | `sessions`, `engagedSessions`, `keyEvents` | `sessionSource` matches the AI regex below |
| AI landing pages | `landingPage`, `sessionSource` | same | same |
| Organic search | `landingPage` | same | `sessionDefaultChannelGroup` = `Organic Search` |
| Trend | `date` | `sessions` | AI regex; then organic |

The AI source regex is a starting point. Extend it when the user's own data shows other
assistants:

```text
chatgpt\.com|chat\.openai\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|grok\.com|meta\.ai|chat\.deepseek\.com|chat\.mistral\.ai|you\.com
```

## Read it honestly

- Many AI visits arrive with no referrer and show up as Direct. AI referrals are therefore a
  floor, not the total. Say this every time.
- Compare engagement and conversion per session for AI and organic visits, not raw counts.
- For pages that get AI referrals, check whether they also get citations in
  `ai-visibility` runs. Pages that get AI visits but aren't in your citation sample point to
  prompts the project doesn't track yet.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- AI sessions by assistant (now vs before), their share of all sessions, engagement rate and
  key events, with organic search next to them.
- The top AI landing pages and what they have in common.
- Two or three actions. Examples: strengthen the pages AI sends visitors to, add a clear next
  step to those pages, and add the prompts that likely lead there to the project.

## Stop if

- GA4 shows no AI referral sessions at all. Report "none seen", check the referrer setup, and don't infer AI traffic from Direct.
- The GA4 property doesn't match the domain in the brief.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-ai-traffic.md`.

Also save one row per page (columns: url, ai_sessions, ai_key_events, organic_sessions, organic_key_events) to
`citeladder/<domain>/<YYYY-MM-DD>-ai-traffic-pages.csv`, or attach it to the Project as a file.
`page-explorer` joins these tables; the record alone is too short to join.

```text
CiteLadder run · ai-traffic · <domain> · <YYYY-MM-DD>
Market: <country, language> · Spend: <calls, est. cost>
Window: <start>-<end> · Source: <GA4 MCP|export> · Property: <id>
AI sessions <n> (<±%>), <n>% of all · key events <n> · by source: <source> <n>; ...
Organic sessions <n> (<±%>) · Top AI landing pages: <path> <n>; ...
```
