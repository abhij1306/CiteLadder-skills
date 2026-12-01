---
name: setup
description: Start a CiteLadder project for a website. Checks the DataForSEO, Firecrawl and Keenable connections and writes a short project brief (brand, competitors, market, buyer prompts, budget) that every other CiteLadder skill reads. Use first, or when the user says set up CiteLadder, start a project, or change competitors, prompts or budget.
---

# Setup

The goal is a one-page project brief that the other skills can trust. It records who the
brand is, who it competes with, where it sells, which buyer questions matter, and how much a
run may spend.

## Where the project lives

There is no database. Use one of these:

- **Claude or ChatGPT Project (recommended).** Create a Project for the site. Paste the brief
  into the project instructions or files, and run every skill inside that Project. Each run
  ends with a *Run record* block, and those chats are the history.
- **Claude Code or Codex.** Save the brief as `citeladder/<domain>/project.md` and each run
  record as `citeladder/<domain>/<date>-<skill>.md` in the working folder.

## Steps

1. **Check the connections** with free or near-free calls:
   - Keenable: `search_web_pages` for the brand name.
   - DataForSEO: `api_request` GET `/v3/ai_optimization/llm_mentions/locations_and_languages`
     (a lookup, not a paid data pull).
   - Firecrawl: only if the user plans to use `site-health`. Skip it otherwise; Keenable's
     `fetch_page_content` reads pages for free.

   Name any server that is missing or not signed in, link the plugin README, and carry on
   with what works. Keenable alone covers `competitor-research`, `voice-of-customer` and
   `page-optimize`.
   - **The user's own data (optional):** look for a Search Console tool (for
     `search-performance`), the GA4 `run_report` tool (for `ai-traffic`), Bing Webmaster
     tools or a Cloudflare MCP. Ask whether server or CDN logs are available (for
     `crawl-logs`). Exports are fine when there's no connector. Record the GSC property and
     the GA4 property ID.
2. **Read the site** with Keenable `fetch_page_content`: the home page, about page, pricing
   page and two or three main product pages, in one call. Note what the company sells, to
   whom, and the words it uses for itself.
3. **Confirm with the user:**
   - brand name and aliases
   - market (country and language)
   - three to six competitors. Suggest some from Keenable searches such as
     "<category> alternatives" or "best <category>", and let the user choose.
4. **Draft 10 to 20 buyer prompts.** Write them as questions a buyer would ask an AI assistant
   before choosing. Tag each one with a topic and a type:
   - Informational (learn about the problem)
   - Comparative (X vs Y, alternatives)
   - Recommendation (best X for Y)
   - Branded (asks about the brand by name)

   At least three quarters must be unbranded, and each topic needs one or more unbranded
   prompts. Let the user edit the list.
5. **Report branding (optional).** Record the name, logo URL and color to use on
   `seo-aeo-report`.
6. **Set the budget.** Ask for a spend cap per run in USD; suggest $2 for a first look. Set
   the default depth to quick. Mention that DataForSEO lets users set daily spending limits
   in its dashboard.
7. **Write the brief** in the format below.

## Project brief format

```text
CiteLadder project · <domain>
Brand: <name> (aliases: ...)
Sells: <one line: what, to whom>
Market: <country>, <language code>
Competitors: <Name> (<domain>); ...
AI models: chat_gpt, gemini, perplexity, claude   (drop any the user doesn't care about)
Budget per run: $<n> · Default depth: quick
Own data: GSC <property|export|none> · GA4 <property id|export|none> · Logs <type|none> · Bing <yes|no>
Report: <owner name> · <logo URL> · <color>
Prompts:
P1 | <prompt> | <topic> | <type>
...
Notes: <standing decisions, e.g. "ignore the jobs subdomain">
```

## Rules

- Prompts must sound like a buyer, not like the brand's marketing copy.
- Competitors are the companies buyers compare against, not every site that ranks.
- Leave unknown facts blank and mark them "to confirm". Don't invent them.

## Answer

Give the brief, the connections that work (and the optional ones that would add the most),
and a suggested first run. Usually that is
`ai-visibility` at quick depth, or `competitor-research` if DataForSEO isn't connected.
