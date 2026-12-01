---
name: keyword-plan
description: Build a keyword and topic plan from a seed topic, keyword list or competitor domain with DataForSEO - search volume, AI search volume, difficulty, intent and AI Overview presence - clustered and ordered by what the brand can win. Use when the user asks what to write, for keyword research, a content plan, topic clusters or content gaps against competitors.
---

## Goal

A plan someone can start writing from: topic clusters in the order to publish, each
with the page that should serve it.

## Steps

1. **Seed:** a topic, keywords, or a competitor domain, plus market and language. Use
   `project.md` for the brand and competitors.
2. **Expand** with DataForSEO Labs (keyword ideas, related keywords, and keywords the
   competitors rank for but the brand doesn't).
3. **Clean:** drop terms that only look related, other meanings, and terms the brand
   can't serve. Say how many were removed and why.
4. **Enrich** each keyword with search volume, difficulty, intent, whether the SERP shows
   an AI Overview, and AI search volume where DataForSEO has it.
5. **Cluster** by the page that should answer them, not by shared words. Give each
   cluster a page type (landing page, comparison, guide, how-to, documentation) and say
   whether an existing brand page already serves it.
6. **Order by winnability:** demand weighed against difficulty and how strong the pages
   that rank are. A smaller cluster the brand can win goes before a bigger one it can't.

## What good looks like

- Every number comes from DataForSEO output, with its market and date.
- Questions and comparisons that trigger AI Overviews or AI answers are marked; they are
  where AI visibility is won.
- One page per cluster; two pages for one cluster compete with each other.

## Answer

A phased plan (first two months, next, later) with each cluster's keywords, volume,
difficulty, page type and the reason for its place. Offer a CSV of every keyword with its
cluster and phase. Suggest `content-brief` for the first cluster.

## Keep the project notes

If you can write files, keep the notes in `citeladder/<domain>/` in the working folder:
read `project.md` first, and save this run as `<YYYY-MM-DD>-<skill>.md`. If you can't write
files, put the result in the conversation and say it wasn't saved.
