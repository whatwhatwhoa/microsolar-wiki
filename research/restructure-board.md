# Restructure board (manager run, 2026-12-13)

Owner's goal, verbatim: "The C:\Projects\microsolar-wiki project I've read and it's not intuitively
laid out at all. The goal is: 1. Educate on the infrastructure of how to design, and install a
micro solar system. 2. Create standards to follow. 3. Provide instructions for community members
to empowered to install their micro solar. I need you to go through the overall guide design, and
restructure it in a way that makes sense. The writing is also opus 5.5ish which makes it hard to
read for common people, but i'll fix it in a later work." Then: "it does not need to follow my own
outline. It needs to follow an outline that feels intuitive."

Scope: structure only. Do not rewrite prose for style; the owner does that later. Move, split,
merge, order, link, label.

## Why the old layout failed

- "Plan your system" held 14 pages of three kinds: concepts to learn, decisions to make, and
  shopping. A reader could not tell what to read first.
- "The code" (13 rule pages) sat between Plan and Install, a wall of rule IDs in the middle of the
  path a first-time reader follows.
- Start here mixed meta pages (mission, how to use, how the code works) with the one story page.
- The sidebar order was not the reading order, so Starlight's prev/next links led nowhere useful.
- Two tools (estimator, planner) sat side by side with no explanation of which to use when.
- Install had no page for the part most people get wrong: the battery, controller and board.

## Target outline (sidebar order = reading order; prev/next follow it)

| # | Section (label) | Directory | Pages in order |
|---|---|---|---|
| 1 | Start here | `start-here/` | How to use this wiki (reading map by reader: learn / plan / install / check) · The mission · A day with solar |
| 2 | Learn how it works | `learn/` (new) | The parts of a system · Energy and load budgets · System sizes · Why not a power station? |
| 3 | Plan your system | `plan/` | Plan your system (overview of the steps, new) · Choose a system voltage · Sizing panels and batteries · System estimator · System planner · Install modes (choose a layout) · Solar with grid backup · Buying parts · When parts are missing |
| 4 | Install | `install/` | Tools and materials · Mounting panels · Battery, controller and board (new outline, `draft: true`) · Distribution wiring · Connection order · Commissioning |
| 5 | Keep it running | `maintain/` | Regular checks · Troubleshooting |
| 6 | The code (rules to check against) | `code/` | How the code works (moved from start-here) then nested groups, files stay flat: System rules (SYS-1, SYS-2) · Solar and charging (GEN-1, GEN-2) · Battery (STO-1, STO-2, STO-3) · Wiring and protection (DIST-1..5) · Outputs and loads (LOAD-1) |
| 7 | Reference | `reference/` | Standards and sources · Glossary |

Why the code sits after Install: the reading path is learn, plan, install, keep running; the code
is what you check a plan or an installation against, and plan/install pages link to rule IDs.
Code URLs do not change (rule IDs and links stay stable). Moved pages get redirects from the old
URL (`redirects` in `astro.config.mjs`).

## Cards

Branches `restructure/<id>`, worktrees `C:/Projects/microsolar-wiki-wt/<id>` (node_modules is a
junction to the main tree). Gate for every card: `npm run build` passes (schema + link checker),
commit on the branch, do not merge. Two agents at once at most; R1 runs alone first.

- [ ] **R1 Layout**: new `learn/` directory and page moves, `how-the-code-works` into `code/`,
  sidebar with labels and nested code groups, redirects for every moved URL, fix every internal
  link, `sidebar.order` = reading order above, AGENTS.md "Pages" section updated for the new
  sections. Owns: everything (runs alone).
- [ ] **R2 Entry pages**: home page cards and hero link follow the outline; "How to use this wiki"
  becomes a reading map (four readers: I want to understand / I am planning a system / I am
  installing one / I am checking one against the code); new `plan/` overview page listing the
  steps in order with one line each; new `install/battery-controller-and-board.md` outline
  (`draft: true`); "How the code works" gets a short lead saying where it sits. Owns:
  `start-here/*`, `index.mdx`, the two new pages, `code/how-the-code-works.md`.
- [ ] **R3 Page placement**: read every learn, plan, install and maintain page; move sections
  that belong to another page's topic (first candidates: `install/distribution-wiring` "What
  cable to buy" and "When parts are hard to find" into `plan/buying-parts` /
  `plan/when-parts-are-missing`; `plan/system-sizes` "Two ways to build Size A" against
  `learn/power-stations`); de-duplicate; keep sources with moved text; add a one-line "Next"
  pointer only where prev/next would mislead. No prose restyling. Owns: existing pages under
  `learn/`, `plan/`, `install/`, `maintain/` (not the pages R2 creates).

## Owner questions (Q-)

(filled in by the manager from agents' reports)

## Log

- 2026-12-13 board written; main at a01cfa8; owner's uncommitted system-planner work left
  untouched in the main tree (untracked files, not in any worktree).
