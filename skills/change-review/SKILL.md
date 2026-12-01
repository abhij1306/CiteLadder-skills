---
name: change-review
description: Compare a new CiteLadder run with earlier ones - what changed in AI visibility, competitors, cited sources, keywords or site health, whether a fix worked, and what to do next - using the run records kept in the Claude or ChatGPT Project or the citeladder notes folder. No paid calls unless the user asks to re-measure. Use for "what changed", "did it work", a monthly review, or a progress report.
---

# Change review

**Not for:** a first measurement (run the skill itself), or a client report (`seo-aeo-report`).

## Find the runs

- In a Claude or ChatGPT Project, search the project's chats and files for
  `CiteLadder run · <skill> · <domain>` blocks.
- In Claude Code or Codex, read `citeladder/<domain>/*-<skill>.md`.
- If there's only one run, offer to re-run that skill at the **same depth, models, market
  and prompts**. Show the estimate before spending.

## Compare fairly

- Compare only like for like: the same skill, market, models and prompt set. If any of these
  changed, compare only the overlap and say what changed. A changed prompt starts a new
  series.
- Show the count and denominator on both sides, and the change in percentage points: 8/20 to
  10/20 is +10 points, not +10%. Never pick the most favourable window or drop losing
  prompts.
- AI answers vary from one run to the next. Treat a move of less than about 10 points on a
  quick sample as noise, unless it repeats across models or runs. A brand going from Absent
  to Named first on the same prompt in several models is a real signal.
- Search Console and GA4 change from week to week. Compare equal windows, and the same
  period a year earlier for seasonal sites. Treat changes under about 10% on small numbers
  as noise.
- Link each change to a likely cause where the evidence supports it: a page published or
  fixed, a source that started citing the brand, a competitor's move. Otherwise say the
  cause is unknown.

## Verify a fix

When the user says they changed something (published a page, fixed robots.txt, got listed
on a site):

1. Find the run record from before the change, and the prompts, pages or defects the fix
   was meant to move.
2. Re-measure only those. For example, the 3 prompts on 2 models, or the affected pages, at
   the same settings. That is usually a few calls.
3. A drafted edit isn't a live change: only data from after the change went live can measure
   it. If there is no follow-up data yet, give a plan instead: the baseline, the metric to
   watch, and the date to check.
4. Give a verdict: **worked** (it moved in the intended direction across models or
   pages), **no change yet** (search engines and models can take weeks to update: suggest
   a date to check again), or **regressed**.

## Answer

Label each finding **measured** (from a tool or export), **seen** (read on the page) or
**inferred**, and rank each fix **blocker**, **material**, **improvement** or **verify**.

- A table of what changed between the runs: metric, before, after, change, and a verdict of
  real or noise.
- Wins, losses and new competitors or sources.
- The next action and when to review again.

## Stop if

- The runs used different prompts, models, markets or depth. Compare only the overlap, and say what changed.
- Only one run exists. Offer a re-run at the same settings instead of comparing.

## Run record

End with this block, so a later `change-review` can compare runs. Keep it in the Claude or
ChatGPT Project; in Claude Code or Codex, also save it to
`citeladder/<domain>/<YYYY-MM-DD>-change-review.md`.

```text
CiteLadder run · change-review · <domain> · <YYYY-MM-DD>
Market: <country, language> · Spend: <calls, est. cost>
Compared: <skill> <date A> vs <date B>
Changes: <metric> <before> -> <after> (<real|noise>); ...
Fix verified: <fix> -> <worked|no change yet|regressed>
```
