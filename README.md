# CiteLadder Skills

**Free, open-source skills for AI search visibility (GEO / AEO) and SEO.**

Find out what ChatGPT, Gemini, Perplexity and Claude tell your buyers. See what competitors
and customers say, and decide what to fix and write next. These are the methods behind
[CiteLadder](https://citeladder.com), packaged as skills for your AI assistant. You don't run a
server, install scripts or set up a database. Your assistant does the work through three MCP
connections, and you decide what gets spent.

## Skills

| Skill | What it does | Paid calls |
|---|---|---|
| `setup` | Checks connections and writes the project brief: brand, competitors, market, buyer prompts and budget | none |
| `ai-visibility` | Asks AI models your buyer prompts and shows who they mention, recommend and cite, and where you lose | DataForSEO |
| `competitor-research` | Covers each competitor's positioning, pricing, proof and recent moves, with optional keyword overlap | optional DataForSEO |
| `voice-of-customer` | Collects buyers' pains, objections, switching triggers and exact words from Reddit, reviews and forums | none |
| `keyword-research` | Builds topic clusters with search and AI demand, difficulty, intent and AI Overview presence | DataForSEO |
| `content-brief` | Shows what wins a question in Google and AI answers, and briefs the page that should win it | optional DataForSEO |
| `page-optimize` | Checks one page for answer-first structure, citable facts, proof, schema and crawler access, and gives ranked edits | none |
| `site-health` | Finds the defects that block crawling, indexing or AI crawlers | optional Firecrawl or DataForSEO |
| `backlink-gap` | Lists sites that cite or link to competitors but not you, ranked as outreach targets | optional DataForSEO |
| `change-review` | Compares runs, checks whether a fix worked, and separates real changes from noise | none, unless you re-measure |
| `action-plan` | Turns the findings into five to eight prioritized actions, each with owner, effort and a check | none |

Ask in plain words, such as "What do people on Reddit say about project management tools for
agencies?", or name a skill.

## You control the cost

- Keenable search and page reading are free (rate limited).
- DataForSEO and Firecrawl charge your own accounts, pay as you go.
- Each paid skill has **quick**, **standard** and **deep** depths and starts at quick.
- Before the first paid call, the skill lists the calls, looks up current prices on the
  provider's pricing page, shows the estimate and waits for your yes.
- It stays under the per-run budget in your project brief, reuses results it already has,
  and ends by reporting what it spent.
- DataForSEO's dashboard can also set hard daily spending limits.

## History without a database

Each run ends with a short *Run record* block. Create a **Claude or ChatGPT Project** for your
site, add the brief from `setup` to it, and run the skills there. The project's chats become
your history, and `change-review` compares the records. In Claude Code or Codex, the skills
also save the brief and records under `citeladder/<domain>/`.

## Install

| Client | How |
|---|---|
| Claude Code | `/plugin marketplace add abhij1306/CiteLadder-skills`, then `/plugin install citeladder-skills@citeladder-skills` |
| Codex and ChatGPT desktop | `codex plugin marketplace add abhij1306/CiteLadder-skills`, then install **CiteLadder Skills** from the Plugins directory |
| Claude.ai and other agents | Upload or copy the folders in `plugins/citeladder-skills/skills/` as skills, and add the connectors below |

## Connect the data

The plugin's `mcp.json` adds three remote MCP servers. DataForSEO and Firecrawl sign in
through your browser the first time you use them (in Claude Code, run `/mcp`).

| Server | Used for | URL |
|---|---|---|
| [Keenable](https://keenable.ai) | Free web search and page reading: competitors, reviews, forums, pages | `https://api.keenable.ai/mcp` |
| [DataForSEO](https://dataforseo.com/model-context-protocol) | AI answers and mentions, Google results, keywords, backlinks | `https://mcp.dataforseo.com/v3/mcp` |
| [Firecrawl](https://docs.firecrawl.dev/mcp-server) | Site maps and wider crawls for `site-health` | `https://mcp.firecrawl.dev/v2/mcp-oauth` |

Notes for some clients:

- **Claude.ai custom connectors:** use `https://api.keenable.ai/mcp-oauth` for Keenable.
- **Clients without browser sign-in:** DataForSEO accepts an
  `Authorization: Basic <base64 of login:password>` header.
- **DataForSEO templates:** its [template gallery](https://dataforseo.com/templates/) has more
  workflows you can combine with these skills.

## Track it over time

These skills take snapshots when you ask. To measure the same prompts on a schedule, prove a
fix worked with tracked evidence, and share results with a team, use
[CiteLadder Cloud](https://citeladder.com). Its official plugin is in the
[ChatGPT plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6b04f8e29ee481919d3827248811c8f4)
and also connects Claude, Codex, Cursor and Grok; see
[CiteLadder](https://github.com/abhij1306/CiteLadder/tree/main/plugins/citeladder#install).
To self-host the full app, see [CiteLadder on GitHub](https://github.com/abhij1306/CiteLadder).

## Contributing

Issues and pull requests are welcome. A skill is one folder in
`plugins/citeladder-skills/skills/` with a `SKILL.md`. The plugin has no scripts: a skill
says which MCP calls to make, what good looks like and how to keep costs down, and the
assistant does the rest. Check a change with `claude plugin validate plugins/citeladder-skills`.

## License

[MIT](LICENSE)
