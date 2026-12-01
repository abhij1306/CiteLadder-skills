---
name: crawl-logs
description: Analyze server, CDN or hosting logs to see which search and AI crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Googlebot, Bingbot and others) visit the site, whether they are genuine, which pages they fetch, how often, and what errors they hit. Uses log files or exports the user provides; nothing to install. Use for log file analysis, AI crawler activity, "is ChatGPT crawling us", crawl budget, or bot verification.
---

# Crawl logs

Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** what robots.txt allows (`ai-readiness`), or human visits from AI assistants (`ai-traffic`).

## Get the logs

Ask the user for one of these:

- Raw access logs (Nginx or Apache combined format)
- CDN or edge logs (Cloudflare, Fastly, Akamai, CloudFront)
- Hosting exports (Vercel, Netlify)
- A CSV with timestamp, IP, user agent, path, status and bytes

Seven to 30 days is enough. Read the file with the assistant's code tool: the analysis tool in
Claude.ai, the Python tool in ChatGPT, or the shell in Claude Code. If the file is too large,
ask for a filtered copy containing only lines that match the bot user agents. Logs contain IP
addresses: analyze them and don't repeat them in the answer.

If the site uses Cloudflare and a Cloudflare MCP is connected, its bot and AI crawler
analytics can stand in for raw logs. Say that the data is sampled.

## Bots to count

| Operator | User-agent tokens | What the visit means |
|---|---|---|
| OpenAI | GPTBot · OAI-SearchBot · ChatGPT-User | training · search index · a user's live fetch |
| Anthropic | ClaudeBot · Claude-SearchBot · Claude-User | training · search · a user's live fetch |
| Perplexity | PerplexityBot · Perplexity-User | index · a user's live fetch |
| Google | Googlebot · Google-Extended (a robots.txt token only, never in logs) | search, which also feeds AI Overviews |
| Microsoft | Bingbot | search, which also feeds Copilot |
| Others | Applebot, Amazonbot, Meta-ExternalAgent, CCBot, Bytespider, DuckAssistBot | various |

A "user" fetch means a person asked an assistant something that made it read the page. That
is the strongest AI demand signal in the logs.

## Verify, don't trust the user agent

Anyone can fake a user agent. Count a hit as **verified** only when its IP falls inside the
operator's published ranges. Fetch the current lists with Keenable `fetch_page_content`:

- OpenAI: `https://openai.com/gptbot.json`, `/searchbot.json`, `/chatgpt-user.json`
- Anthropic: `https://claude.com/crawling/bots.json`
- Perplexity: `https://www.perplexity.ai/perplexitybot.json`, `/perplexity-user.json`
- Google: `https://developers.google.com/static/crawling/ipranges/common-crawlers.json`
  (special crawlers and user-triggered fetchers have files in the same folder)
- Bing: `https://www.bing.com/toolbox/bingbot.json`

If a list has moved, search for the operator's current one. Report hits as **verified**,
**claimed** (the user agent matches but the IP doesn't) and **unverifiable** (no published
ranges).

## Findings

- Hits per bot per day, verified only, and the trend.
- Pages fetched most and important pages never fetched. Compare against the sitemap and the
  key pages in the brief.
- Status codes per bot. 4xx, 5xx and redirect chains served to crawlers are defects.
  Repeated 403s usually mean a firewall or bot rule. Check whether robots.txt allows the bot
  while the CDN blocks it.
- Fetch freshness: days since each key page was last fetched by each AI bot.
- Wasted crawl: bots fetching parameters, faceted URLs, old assets or redirect loops.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- A table of verified hits by bot (now vs before), each with its top pages and error rate.
- Blocks and errors to fix, with evidence: the status code, the path pattern and the count.
- Key pages AI bots haven't fetched, and why that may be: blocked, orphaned or slow.
- The page table for `page-explorer` (see Run record).

## Stop if

- URLs carry emails, names or account IDs. Strip them before the analysis, and quote none of it.
- Bot IP ranges can't be checked. Label every bot "claimed", not verified.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-crawl-logs.md`.

Also save one row per page (columns: url, ai_hits, last_ai_fetch, bot_errors) to
`citeladder/<domain>/<YYYY-MM-DD>-crawl-logs-pages.csv`, or attach it to the Project as a file.
`page-explorer` joins these tables; the record alone is too short to join.

```text
CiteLadder run · crawl-logs · <domain> · <YYYY-MM-DD>
Market: <country, language> · Spend: <calls, est. cost>
Window: <start>-<end> · Source: <log type> · Lines: <n>
Verified hits: <bot> <n> (<±%>); ... · Claimed-only: <n>
Errors to crawlers: <status> <path pattern> <n>; ...
Key pages not fetched by AI bots: <path>; ...
```
