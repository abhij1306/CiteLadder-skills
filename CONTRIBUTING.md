# Contributing to CiteLadder Skills

Thanks for helping. Every skill is a markdown file that tells an AI assistant which MCP calls
to make, what good looks like, and how to keep costs down. Improving a skill takes no code.

## Ground rules

- **No scripts in the plugin.** The assistant does the work through MCP and its own code tool.
  CI rejects `.py`, `.sh`, `.js`, `.ps1` and similar files under `skills/` and `assets/`.
- **The user controls spend.** A skill with paid calls has quick, standard and deep depths,
  shows an estimate with current prices before the first paid call, and reports what it
  spent.
- **Evidence only.** Every number comes from tool output or a run record. A failed call is
  "not measured", never a guess.
- **End with a Run record** so `change-review` and `seo-aeo-report` can use the result
  (`setup` is exempt: it writes the brief). A skill that measures pages also saves a page
  table (`<date>-<skill>-pages.csv`) for `page-explorer`. The record's `Depth:` field
  appears only in skills that have depths.
- **Specific over generic.** Name the endpoint, the request body, the fields to read and the
  rule that decides each finding. Leave out advice the model already knows.
- **One skill, one job,** under about 6,000 tokens. Split a skill that grows past that.
- **Route and stop.** Every skill has a **Not for:** line naming the skills to use instead,
  and a `## Stop if` section for the cases where it should ask rather than carry on. CI
  checks both.
- **Label the evidence.** Findings say whether they were *measured*, *seen* or *inferred*,
  and fixes are ranked *blocker*, *material*, *improvement* or *verify*. Skills that write
  rather than audit (`setup`, `prompt-builder`, `content-brief`, `content-write`,
  `comparison-page`) cite their sources instead. CI checks both rules.
- **Say what each tool can see.** Keenable returns page text, not raw HTML or headers; a
  check its output can't show is *not measured*, never a defect.

## Layout

The repo root is the plugin, so Open Plugins scanners and every marketplace find it.

```text
plugin.json, .claude-plugin/plugin.json     manifests (keep versions equal)
gemini-extension.json                       Gemini CLI extension (same version)
.cursor-plugin/plugin.json                  Cursor plugin (same version)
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
2. Add a row for the skill to the matching README skills section, and to the routes in
   `setup` if it starts or changes one.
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
- Bump the version in every manifest when you change what a skill does.

## Reporting a problem

Open an issue with the skill name, the client (Claude, ChatGPT, Codex, other), the connectors
you used and what went wrong. Leave out credentials and private data.
