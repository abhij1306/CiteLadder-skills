---
name: setup
description: Set up a CiteLadder project for a website - check the DataForSEO and Firecrawl connections, then record the brand, competitors, markets and buyer prompts the other CiteLadder skills use. Use first, or when the user says set up CiteLadder, start a project or change competitors or prompts.
---

## Goal

A short project record the other skills can trust: who the brand is, who it competes
with, where it sells, and which buyer questions matter.

## Steps

1. **Check the connections.** Make one cheap call to each server: a Firecrawl scrape of the
   home page, and a DataForSEO call such as search volume for the brand name. If a server
   is missing or not signed in, say which one, how to connect it (see the plugin README),
   and stop.
2. **Read the site.** Scrape the home page, the about page and the main product or service
   pages. Note what the company sells, to whom, and the words it uses for itself.
3. **Ask the user** to confirm or correct: brand names and aliases, the markets
   (country and language), and three to eight competitors. Suggest competitors from the
   pages that rank for the main category terms (DataForSEO SERP or Labs competitor tools),
   but let the user decide.
4. **Draft buyer prompts:** 15 to 25 questions a buyer would ask an AI assistant before
   choosing. Mostly unbranded (category, problem, comparison and "best X for Y" questions),
   plus a few branded ones, each tagged with a topic. Let the user edit them.
5. **Write `project.md`** with: domain, brand and aliases, what it sells, markets,
   competitors (domain and names), and the prompts with their topics and whether each
   is branded.

## What good looks like

- Prompts sound like a buyer, not like the brand's marketing copy.
- Unbranded prompts are the ones that show discovery; keep them the majority.
- Competitors are the ones buyers actually compare against, not every site that ranks.
- Nothing is invented: unknown facts are left blank and marked to confirm.

## Answer

What was set up, what is still missing, and the next skill to run
(`visibility-check` or `site-triage`).

## Keep the project notes

If you can write files, keep the notes in `citeladder/<domain>/` in the working folder:
read `project.md` first, and save this run as `<YYYY-MM-DD>-<skill>.md`. If you can't write
files, put the result in the conversation and say it wasn't saved.
