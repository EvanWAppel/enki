# DECISIONS — the Ledger

The durable *why*. One entry per decision with a **real trade-off** — what was chosen, what was rejected, and why. Append-only; newest at the bottom. The agent drafts the entry; the human confirms it.

## 2026-09-25 — Add wordly, promote weather, as featured (not showcase) entries

**Context.** wordly (a private WWF-style word game, v1 shipped) and weather (ad-free
forecast + radar) are both live and were missing or stale in the portfolio. weather had
been sitting in the work-in-progress block despite being deployed.

**Chosen.** Add both as `featured` projects with full copy (proves, roleTags, detail,
honestNote) and original SVG logos, placed under "More projects" rather than the curated
showcase set.

**Rejected.** Promoting either into the 6-project `showcase` carousel now.

**Why.** The showcase test (`__tests__/data/projects.test.ts`) requires every showcased
project to lead with a real screenshot. Capturing screenshots needs a browser (off by the
global guardrail), and wordly's board sits behind magic-link auth so it cannot be reached
headlessly at all. Rather than fake or skip the screenshot invariant, both ship as featured
now; either can be promoted to showcase once Evan supplies a PNG. Tracked in BLOCKED.md.

## 2026-09-27 — Roster prune: align data/projects.ts to the 16-project roster

**Context.** PORTFOLIO-PLAN.md locked a 16-project target roster, but `main` still carried
archived and superseded cards. This pass prunes to match.

**Chosen.** Remove `lucre`, `bartleby`, `seer`, `wormsworth`, and the four separate `learn-*`
cards. Add `gregan` (featured, live Glendora open-data explorer), `ansel` (featured, macOS
photo-captioning CLI, github-only), and `roodle` (wip, async drawing game). Hold `niu_ma`.

**Rejected.** Consolidating the four `learn-*` into one `learn` card (the earlier #37/orch
approach); keeping `bartleby`. Both conflict with the final roster, which drops `learn`
entirely and drops `bartleby`.

**Why.** The roster is the source of truth. `learn` and `bartleby` are not on it, so they go.
`roodle` ships as wip because its PRD says the core game is live but no public URL could be
confirmed (blocked on a URL from Evan). `niu_ma` is held out of this pass because it has no
confirmed deployment; adding it would mean either omitting a live link or inventing one.

## 2026-09-27 — roodle goes live; niu_ma added as work-in-progress

**Context.** Evan supplied deployment URLs for the two remaining roster projects:
roodle at roodle-web-production.up.railway.app and niu_ma at niuma-production.up.railway.app,
noting niu_ma "is failing a lot."

**Chosen.** Promote `roodle` to a `featured`, live entry with full copy (it returns 200,
titled "Roodle — draw & guess with friends"). Add `niu_ma` as a `wip` card with no live link.

**Rejected.** Giving `niu_ma` a live link now.

**Why.** `niu_ma`'s URL returns 404 on every attempt (a Railway no-active-deployment page),
and the hostname variants 404 too, matching Evan's "failing a lot." Putting that link on a
public portfolio would point recruiters at a broken page. It ships as `wip` (built, honestly
described, no live link) until the deployment serves a 200. This completes all 16 roster
projects on the site, 15 live/featured and niu_ma as the one work-in-progress.

## 2026-10-23 — Clear stale weather/gregan screenshot blockers; narrow the domain blocker

**Context.** Two BLOCKED.md items asked Evan for PNG screenshots to promote weather and gregan
into the showcase, but #42 already showcased both with animated GIFs
(`/assets/screenshots/weather.gif`, `/assets/screenshots/gregan.gif` set as `screenshot` on
`main`). The domain blocker still listed transfer and nameserver steps that are done: the
registrar is Porkbun and NS records point at Cloudflare.

**Chosen.** Delete both screenshot blockers. Reword the domain blocker to the one remaining step:
cancel the Wix Premium plan and Wix domain auto-renew before Nov 28, 2026.

**Rejected.** Keeping the screenshot items open until PNGs exist, or keeping the full multi-step
domain checklist.

**Why.** The GIFs satisfy the showcase screenshot invariant, so a PNG would add nothing. Leaving
finished steps in an open blocker hides the one action that still has a deadline. Approved by
Evan, blocker triage 2026-10-23.

## 2026-11-21 — Demo cards for five private-repo apps; employer-facing work leads the showcase

**Context.** PLAT-SITE-02 asked for cards for the apps with public `<app>-demo.evanappel.me`
hosts. ragnarok, daltrey, homestar, bourdain and todo-dashboard had no card, and all five repos
are private. daltrey's own AGENTS.md said nothing about it should go anywhere public, and Jim Riley
contributed daltrey's market research.

**Chosen.** Add all five as showcased cards that link the public demo and no source repo. Lead
the showcase with ragnarok, daltrey and homestar (so they are the homepage top three), then the
geography explorers (robbins, groening, gregan), then the rest, with games (wordly, boor, roodle)
last. Credit Jim Riley's market research on daltrey (not ragnarok, where he has no commits).
Give boor its demo link.
Screenshots are headless Playwright captures of each public demo, all on synthetic data.

**Rejected.** Leaving daltrey off because of its private-repo rule; listing the five under
"More projects" without screenshots (that would put them below the games); waiting on
hand-made screenshots; and making the repos public to add GitHub links.

**Why.** Evan ranked these three as the most impressive to employers and approved a public
daltrey card. The showcase needs a real screenshot per card, and the demos already show only
synthetic data. Naming the collaborator's actual contribution is honest about shared work. homestar's method
line claims only test-first work, PR sign-offs and CI until its adversarial reviews are done.
Evan confirmed the ordering, the daltrey card and figures, and the credit on 2026-11-21.

## 2026-12-24 — Cheat Sheets tab: a synced PDF snapshot of signal-sheets

**Context.** Evan wanted the Signal Sheets one-pagers (`EvanWAppel/signal-sheets`, public)
reachable from a tab in the site's top nav. The repo holds each sheet as print-sized HTML
(US Letter) and as a rendered PDF, plus technical, executive and advanced package PDFs.

**Chosen.** A `/cheat-sheets` page (tab label "Cheat Sheets") listing all 42 sheets in the
README's three groups, with each edition opening its PDF and the three packages as
downloads. `scripts/sync-cheat-sheets.mts` copies the PDFs into `public/cheat-sheets/` and
writes `data/cheatSheets.json` from the sheet HTML. Re-running it plus a PR is how updates
land. With an eighth tab the desktop nav no longer fits at 768px, so it now switches to the
hamburger below `lg` (1024px) instead of `md`.

**Rejected.** Serving the HTML sheets (letter-sized, poor on phones); porting them to
native pages (drifts from the source); fetching from GitHub at build time (every Vercel
build would depend on GitHub, and updates still need a redeploy); linking out to GitHub's
PDF viewer; tightening nav gaps to stay at `md` (too close to call without a browser).

**Why.** PDFs keep the print-perfect layout the sheets were designed for. A committed
snapshot keeps the build offline-safe and makes every content change reviewable. The
cost is about 22 MB of PDFs in the repo per sync. Evan chose scope, format, sync and label
on 2026-12-24. The nav breakpoint change is pending his confirmation.

## 2026-12-24 — Interactives tab; mondaugen, Elvis and reactor-sim lead the homepage

**Context.** Evan built nine infographic sites from Claude artifacts (fill-lake-mead,
power-mix, federal-budget, reactor-sim, movie-money, superfund, consumer-credit,
traffic-jam, interior-design) and wanted a tab for them. He also wanted mondaugen, Elvis
and reactor-sim on the homepage. Six of the nine are live at `<id>.evanappel.me`.
federal-budget, consumer-credit and traffic-jam are not deployed yet.

**Chosen.** An `/interactives` tab (label "Interactives") listing all nine in Evan's order
from `data/interactives.ts`. Each one is also a `/projects` card, and draft PR #92's Power
Mix card is folded in. The three that aren't deployed show "Coming soon" and sit in Work in
progress with no live link until they ship. Showcase ranks 1–3 go to mondaugen, Elvis and
reactor-sim, and ragnarok, daltrey and homestar shift to 4–6, with everything else keeping
its relative order. reactor-sim gets the role tags "Full-Stack" and "Developer Advocacy",
the same as its sibling, Power Mix.

**Rejected.** Leaving the three undeployed sites off the tab; linking their claude.ai
artifacts (that would mean publishing them); a tab-only listing with no project cards;
swapping ranks instead of shifting them.

**Why.** This reverses the 2026-11-21 decision that employer-facing work leads the
showcase: Evan now wants the homepage to lead with these three. Coming-soon cards keep the
tab complete without inventing links. Evan chose label, scope, ordering and the
both-places listing, and confirmed the reactor-sim role tags, on 2026-12-24.

## 2026-12-24 — Cheat sheets: a daily Action opens the sync PR

**Context.** Evan wanted new signal sheets to reach the site without anyone remembering to
run `npm run sync:cheat-sheets`.

**Chosen.** `.github/workflows/sync-cheat-sheets.yml` runs daily and on demand. It syncs,
skips the run when no sheet changed (a signal-sheets commit that only edits its README just
moves the recorded commit), runs the tests and typecheck, and force-pushes
`bot/sync-cheat-sheets` with one open PR. Evan merges; that deploys. The sync now files a
topic under one group, so a one-page executive stays with its two-page technical edition.

**Rejected.** Auto-merging the sync (nothing deploys without Evan's approval); a
push-triggered `repository_dispatch` from signal-sheets (needs a personal access token stored
in that repo, for at most a day saved); a process rule alone (it's the step that gets
forgotten).

**Why.** No new secrets, and every content change stays a reviewable PR. The cost is up to a
day's lag, or one `gh workflow run`. PRs opened with `GITHUB_TOKEN` don't trigger `ci.yml`,
so the workflow runs the checks itself. It needs the repo setting that lets Actions create
PRs. Evan chose the PR-opening Action on 2026-12-24 and confirmed this entry on 2026-12-25.

## 2026-12-28 — Interactives: link only what resolves; add grocery, internet and math

**Context.** Evan asked for the tab to link every live site and to gain cards for the new
interactives. On 2026-12-28 `macro-economics.evanappel.me` did not resolve, although its card
(PR #101) had merged with a live link. federal-budget was live but still said coming soon.

**Chosen.** federal-budget gets its live link. macro-economics goes back to coming soon until
its domain is attached. grocery, internet and math join as coming-soon cards after it, which
makes thirteen, the same set as the `portfolio/interactive` folder. The Superfund and Interior
Styles cards are rewritten to match their current sites.

**Rejected.** Leaving the macro-economics link up until the site ships (it's a dead link);
adding sea-farer (a game, not one of the artifact explainers).

**Why.** A visitor should never click through to a dead page. When a site ships, its card needs
its `live` link added and `wip` removed. Drafted by Claude; Evan to confirm.
