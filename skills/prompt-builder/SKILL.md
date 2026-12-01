---
name: prompt-builder
description: Build the buyer prompts a brand tracks in AI answers - map what it sells into buyer topics and needs, plan a balanced mix of unbranded, brand and comparison questions across buying stages, write them the way buyers ask ChatGPT, and screen out advice questions, duplicates and loaded wording, grounded on real Search Console queries when connected. No paid calls. Use when setting up prompts, adding a topic, refreshing a stale prompt set, or "which questions should we track".
---

# Prompt builder

The prompts decide what every AI visibility number means. Each one must be a question a real
buyer asks an AI assistant on the way to a purchase, whose best answer names specific
products, services or providers. `setup` runs this skill; run it on its own to add a topic or
refresh the set. Read the project brief first (see `setup`). If there isn't one, ask for the domain, market and
competitors, or offer to run `setup`.

**Not for:** measuring the answers (`ai-visibility`), keyword volumes (`keyword-research`), or
the searches behind one prompt (`query-fan-out`).

## Inputs

- What the business sells, read from its product, service and pricing pages with Keenable
  `fetch_page_content` (one call for all of them).
- Optional: Search Console queries from the last 90 days with 10 or more impressions.
- Optional: the user's note for this run, such as "focus on the new enterprise plan".

## Steps

1. **Topics.** Group the offerings into at most 10 buyer categories of one to five plain
   words, the generic name of the kind of thing ("golf nets", "payroll software"). Never a
   brand, product line, model, size or spec. Keep existing topics; rename, merge or drop one
   only with a reason.
2. **Needs per topic.** List short values (one to six words, one idea each) of three kinds:
   - **attributes** buyers choose between ("weatherproof", "under $50")
   - **situations** or constraints ("small backyard", "no developer on the team")
   - **audiences** ("beginners", "youth football coach")

   Use only what the site supports or what is standard for that kind of offering. Split
   alternatives: "garage" and "basement" are two values, never "garage or basement". Mark
   each value *confirmed* (on the site or from the user) or *suggested*.
3. **Plan the slots.** A prompt is one topic × one need × one buying stage. Use every need
   once before repeating one, and prefer confirmed needs. Spread the stages:

   | Stage | Intents |
   |---|---|
   | Awareness | learn the options, solve a problem, get a recommendation |
   | Consideration | solve, recommend, compare, validate |
   | Decision | compare, validate, buy, recommend |

4. **Set the mix.** By default at least three quarters are **core** (unbranded); the rest are
   **brand** and **comparison**. Weight topics by how many offerings they cover. Name a place
   in about half the prompts for a local business and a quarter for a regional one; national
   and global businesses get none.
5. **Write** 6 to 12 words, never more than 16, in the market's language:
   - **core:** name no brand or competitor, and ask for options to buy, hire or enrol in.
   - **brand** (at most 10 per run and 30 in the project): name the brand and ask, never
     assert. Angles: recommend it for one need, pros and cons, reasons not to choose it, worth
     the price, what reviews say.
   - **comparison:** the brand against one named competitor.

   Vary the job each prompt does (best option for a need, an alternative to something that
   disappointed, where to buy, who offers it, a shortlist for a situation) and the opening
   words. No opening starts more than 40% of the set.
6. **Ground (optional).** Show up to three Search Console queries per topic as examples of
   buyer wording. Don't copy them. Their impressions are search demand, never AI prompt
   volume.
7. **Screen every prompt.** Rewrite or drop any that fails:
   - A good answer names specific options. How-to, "what to look for", "what kind of",
     definition, care and yes/no questions fail.
   - It carries one need. Two settings or audiences joined by "or" or "and" fail.
   - It has decision value beyond category plus "best".
   - A brand prompt claims nothing the site doesn't state: "Are Acme nets worth the money?",
     not "Why are Acme's weatherproof nets so expensive?".
   - It isn't a reworded duplicate of another prompt, and it doesn't stack niche attributes
     that only the brand matches.
   - It has no template slot such as [city].
8. **Review with the user.** Show the set grouped by topic. The user accepts, edits or
   rejects each prompt. Mark a need with no evidence behind it as a *hypothesis*.

## Answer

The prompt lines below, then: the topics and needs used, the mix (core, brand and comparison
shares, the stage split, the share naming a place), what was dropped and why, and the
hypotheses. Write the accepted prompts into the project brief in this format:

```text
P<n> | <prompt> | <topic> | <core|brand|comparison> | <awareness|consideration|decision>
```

A changed prompt starts a new series. Give new prompts new numbers rather than reusing old
ones, so `change-review` compares like for like.

## Stop if

- The site doesn't make clear what is sold. Ask; don't invent offerings.
- The user wants prompts only the brand can win. Explain that they would inflate every
  visibility number, and keep them out of the core set.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-prompt-builder.md`.

```text
CiteLadder run · prompt-builder · <domain> · <YYYY-MM-DD>
Market: <country, language> · Depth: <quick|standard|deep> · Spend: <calls, est. cost>
Prompt set: <n> prompts (<core>/<brand>/<comparison>) · Topics: <list>
Added: P<id>, ... · Retired: P<id>, ... · Grounded: <yes|no>
```
