# CiteLadder Skills

**Free, open-source skills for AI search visibility (GEO / AEO) and SEO.**

Know what ChatGPT, Claude, Gemini, Perplexity and Google AI Overviews tell your buyers, find
what holds your site back, and know what to write next. These are the methods behind
[CiteLadder](https://citeladder.com), packaged as a plugin for your AI assistant. There is no
server to run and no database: the skills work on your own DataForSEO and Firecrawl connections.

## Skills

| Skill | What it does |
|---|---|
| `setup` | Checks the connections and records your brand, competitors, markets and buyer prompts |
| `visibility-check` | Asks AI assistants your buyer questions and shows who they mention, recommend and cite, and why you lose |
| `site-triage` | Crawls your site for the technical defects that matter: indexability, canonicals, structured data, rendering and AI crawler access |
| `content-brief` | Shows what wins a buyer question in Google and AI answers, and briefs the page that should win it |
| `keyword-plan` | Turns a seed topic or competitor into topic clusters ordered by what you can win |

Ask in plain words, such as "How do AI assistants answer questions about project management
software for agencies?", or run a skill by name.

## Install

| Client | How |
|---|---|
| Claude Code | `/plugin marketplace add abhij1306/CiteLadder-skills`, then `/plugin install citeladder-skills@citeladder-skills` |
| Codex and ChatGPT desktop | `codex plugin marketplace add abhij1306/CiteLadder-skills`, then install **CiteLadder Skills** from the Plugins directory |
| Other agents | Copy `plugins/citeladder-skills/skills/` into your agent's skills folder and connect the two servers below |

## Connect the data

The plugin's `mcp.json` adds two remote MCP servers. Each signs in through your browser the
first time it's used (in Claude Code, run `/mcp`). You pay each provider for what you use.

| Server | Used for | URL |
|---|---|---|
| [DataForSEO](https://dataforseo.com/model-context-protocol) | AI answers (AI Optimization), Google results and AI Overviews, keywords, competitors | `https://mcp.dataforseo.com/v3/mcp` |
| [Firecrawl](https://docs.firecrawl.dev/mcp-server) | Crawling and reading web pages | `https://mcp.firecrawl.dev/v2/mcp-oauth` |

If your client doesn't support browser sign-in, DataForSEO also accepts an
`Authorization: Basic <base64 of login:password>` header; see its
[MCP setup page](https://dataforseo.com/model-context-protocol). DataForSEO's
[template gallery](https://dataforseo.com/templates/) has more workflows you can combine with
these skills.

## Your notes

When your assistant can write files, the skills keep a project folder,
`citeladder/<domain>/`, with `project.md` (brand, competitors, prompts) and one dated file per
run. Nothing is sent anywhere except the calls to DataForSEO and Firecrawl.

## Track it over time

These skills take a snapshot. To measure the same prompts on a schedule, prove a fix worked,
and share the results with a team, use [CiteLadder Cloud](https://citeladder.com). Its official
plugin is in the [ChatGPT plugin directory](https://chatgpt.com/plugins/plugin_asdk_app_6b04f8e29ee481919d3827248811c8f4)
and connects Claude, Codex, Cursor and Grok too; see
[CiteLadder](https://github.com/abhij1306/CiteLadder/tree/main/plugins/citeladder#install).
To self-host the full app, see [CiteLadder on GitHub](https://github.com/abhij1306/CiteLadder).

## Contributing

Issues and pull requests are welcome. A skill is a folder in `plugins/citeladder-skills/skills/`
with a `SKILL.md`; keep each one short, specific about what good looks like, and honest about
its limits. Check a change with `claude plugin validate plugins/citeladder-skills`.

## License

[MIT](LICENSE)
