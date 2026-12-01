# Contributing to CiteLadder Skills

Thanks for helping. Every skill is a markdown file that tells an AI assistant which MCP calls
to make, what good looks like, and how to keep costs down. Improving a skill takes no code.

## Ground rules

- **No scripts in the plugin.** The assistant does the work through MCP and its own code tool.
  CI rejects `.py`, `.sh`, `.js` and similar files under `skills/` and `assets/`.
- **The user controls spend.** A skill with paid calls has quick, standard and deep depths,
  shows an estimate with current prices before the first paid call, and reports what it
  spent.
- **Evidence only.** Every number comes from tool output or a run record. A failed call is
  "not measured", never a guess.
- **End with a Run record** so `change-review` and `seo-aeo-report` can use the result.
- **Specific over generic.** Name the endpoint, the request body, the fields to read and the
  rule that decides each finding. Leave out advice the model already knows.
- **One skill, one job,** under about 6,000 tokens. Split a skill that grows past that.

## Layout

The repo root is the plugin, so Open Plugins scanners and every marketplace find it.

```text
plugin.json, .claude-plugin/plugin.json     manifests (keep versions equal)
.claude-plugin/marketplace.json             Claude Code marketplace (source ./)
.agents/plugins/marketplace.json            Codex marketplace (path ./)
mcp.json                                    bundled MCP servers
skills/<name>/SKILL.md                      one folder per skill; name = folder
skills/<name>/references/                   optional templates or long reference tables
scripts/check-skills.mjs                    CI checks (repo tooling, no scripts in skills/)
```

## Add or change a skill

1. Create `skills/<name>/SKILL.md`. Its frontmatter has `name` (the
   folder name) and a `description` of 80 to 1,024 characters that says what the skill does
   and when to use it.
2. Add a row for the skill to the README skills table.
3. Run the checks:

   ```text
   npm run check        # skills, frontmatter, size, manifests, README rows
   npm run validate     # needs the Claude Code CLI
   ```

4. Try the skill on a real site at quick depth, and give the result and the spend in the PR.

## Pull requests

- One change per PR, with a plain-sentence title.
- Say what you ran, on which site, and what it cost. Don't include personal data from logs,
  analytics or reviews.
- Bump the version in both manifests when you change what a skill does.

## Reporting a problem

Open an issue with the skill name, the client (Claude, ChatGPT, Codex, other), the connectors
you used and what went wrong. Leave out credentials and private data.
