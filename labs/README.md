# Labs

Three parts, in order. The loop is the same everywhere: `[clarify →] plan → exec-plan → review --fix → ship`, right-sized to the work (see [CLAUDE.md](../CLAUDE.md#right-sizing-the-work)).

| Part | What | Where |
|------|------|-------|
| **1. Foundation** | The loop for one feature, once, on `todo-app/` (shared lists), ending in a pull request and a handoff | [`foundation.md`](foundation.md) |
| **2. Case work** | The loop on a case, gated by C1–C5 | [`case-work.md`](case-work.md), from brief to first PR; gates below |
| **3. Exercise catalog** | Optional deepening: end of Day 3 if there is time, or when your case calls for one | [below](#3-exercise-catalog) |

In the foundation, paths are relative to `todo-app/`, where you start Claude Code. In case work they are relative to your case repo's root. Start every step in a fresh session (`/clear`), because each AndThen skill ends by printing the next command to paste.

## 1. Foundation

[`foundation.md`](foundation.md) has one section per step. Each takes the previous step's artifact as input and ends with a checklist and a sizing check.

| Step | Skills | You produce |
|------|--------|-------------|
| [F1 – Orientation and set up](foundation.md#f1--orientation-and-set-up) | `now-what`, `init`, `describe` | A project AndThen can navigate |
| [F2 – Clarify](foundation.md#f2--clarify) | `clarify` | `prd.md` |
| [F3 – Decide](foundation.md#f3--decide) | `decide`, `domain --mode glossary` | An ADR and a glossary |
| [F4 – Plan](foundation.md#f4--plan) | `plan`, `visualize` | `plan.json` and a FIS per story |
| [F5 – Implement](foundation.md#f5--implement) | `exec-plan <plan.json>` | Committed code, proven, story by story |
| [F6 – Verify and review](foundation.md#f6--verify-and-review) | `review --fix` | A review report, findings fixed |
| [F7 – Ship and hand off](foundation.md#f7--ship-and-hand-off) | `ship`, `handoff` | A pull request and a handoff |

## 2. Case work

Alone or in a team of two to four, you take a prepared case with a brief, build it in a new GitHub repo you create for it, and run the loop on it, sized to each piece of work. "Team" below includes a team of one. **The process is the product.** What you deliver is the artifact trail and the gates you passed, not how finished or polished the app looks. A half-built case with every gate passed is a better result than a polished app built around a skipped gate.

Five gates, each approved by your facilitator against the **files**, not the running app. Your facilitator approves a gate at your table when you are ready. Five times in the three days, every team also presents to the whole room: on the morning of day 2 (C1), midday and end of day 2 (C2, then the first PR), midday on day 3 (the second PR's plan) and at the close (C5). You walk through your decisions, the solution, the consequences and the trade-offs, with the artifacts as proof. In a team, the facilitator picks who explains, at the table and in the room, so everyone on the team needs to understand what was built and why. C1 and C5 apply to the case; C2 to C4 apply to every pull request, because AndThen ties a `plan.json` and its FIS files to a branch, so a PR is a plan.

| Gate | Passed when |
|------|-------------|
| **C1 – Case framed** | Your own case repo is on GitHub (one repo per case, not a fork) with `docs/PRODUCT.md` and its Proportionality facts, `docs/specs/<slug>/prd.md` for the MVP with at least three acceptance criteria, the stack decided in ADRs that name the alternatives weighed, the criterion that decided, a consequence and the door type, and the test command passing on a clean clone. |
| **C2 – Plan approved** | `plan.json` and a FIS per story exist, every scenario has a runnable proof, no `OVERSIZE:` is unresolved, every ADR added to `docs/adrs/` since C1 names the alternatives weighed, the criterion that decided, a consequence and the door type, and the plan fits one pull request. You can say why the plan has the stories it has. A case with a UI has a wireframe in `docs/wireframes/<feature>/` for every screen the plan builds. **No `exec-plan` before C2.** |
| **C3 – First story green** | The story's `plan.json` row is `done` with a `verified.summary` quoting a check that was run (command, exit status, result line), the report has its `Reviewed:` line, and you reflected on whether the next FIS needs to change. |
| **C4 – Review passed** | Every story in `plan.json` is `done`, and `review --fix` came back `PASS` on every lens (or `FAIL` marked `**Remediated**:` with every finding behind it resolved), with no open CRITICAL or HIGH finding and every scenario traced to a run proof. Approved before `ship`. Then `ship` opens the PR, the room reads its text at R3, and you merge it with a merge commit before the next feature. |
| **C5 – Closed** | The case repo has all its PRs merged, your demo has shown the six things your facilitator looks for, and your friction log names one concrete next change to your harness. |

Day 2 is the case day. It opens with the case start: you create your repo, frame the product and the MVP with `clarify`, decide the stack with `decide` and scaffold it, then pass C1 and give the first presentation. Then you aim for a first pull request that builds the MVP, through C2 to C4. **[`case-work.md`](case-work.md) walks you through it, step by step.** From the first morning your facilitator shows the six things they look for in your final demo. No points, no grades: it is a conversation, so nobody aims at the wrong target. 

**The friction log is GitHub issues in your case repo**, one issue per row, so it stays out of the working tree and out of the agent's context. Copy [`.github/ISSUE_TEMPLATE/`](../.github/ISSUE_TEMPLATE/) from this repo into your case repo and create the label once:

```bash
gh label create friction --description "A row in the friction log" --color D93F0B
```

A friction row is written the moment you correct the agent or the workflow gets in your way, as in the foundation. At every presentation you read one friction row aloud and say where its fix belongs.

The rest of the case kit (the brief template and the gate board) is coming in `case-kit/`.

## 3. Exercise catalog

Optional deepening. Do them at the end of Day 3 if there is time, or earlier when your case needs one or you are curious. Nothing is assigned; your facilitator may point you to one when its trigger shows up in your own artifacts. Each exercise opens with what you do, why it matters and what you have at the end, then **When to pull it**, with the signs to look for in your own artifacts. After that come **Input**, **Output**, **Steps**, **Verify** and **Sizing check**.

| Exercise | Skills | Pull it when |
|----------|--------|--------------|
| [X1 – Decide and model](x1-decide-model.md) | `decide`, `domain --mode glossary`, `spike` | `clarify` showed a solution fork, or the artifacts use two names for one thing |
| [X2 – UI/UX](x2-ui-ux.md) | `ui-ux-design`, `visual-validation` | The case needs more than the MVP's wireframes: a design system, clickable mockups, or a built screen checked against its design |
| [X3 – Strategic design](x3-strategic-design.md) | `domain --mode event-storming`, `domain --mode subdomains,contexts`, `visualize` | Several subdomains, or no one can say where a module ends. First ask whether it deserves a Domain Map |
| [X4 – Show and publish the plan](x4-show-plan.md) | `visualize`, `tracker publish` | Someone outside your session must read the plan, or it should go to a tracker |
| [X5 – Parallelize, run unattended](x5-parallel-autonomy.md) | `exec-plan --worktree`, `exec-plan --auto`, role agents, AndThen's `extras/permissions/` and `extras/hooks/` | After C3 you choose parallel or unattended runs. Entry check: two stories with no dependency path between them. [Going further](x5-parallel-autonomy.md#going-further): who holds a parallel plan, and [a pipeline with no one in the chair](x5-parallel-autonomy.md#a-pipeline-with-no-one-in-the-chair) |
| [X6 – Context, brownfield, maintenance](x6-context-maintenance.md) | `describe --model`, `init`, `handoff`, `simplify-code` | Your own or an inherited repo, context rot between days, duplication after reflection |
| [X7 – Trust the tests](x7-trust-tests.md) | `triage`, `testing` | An unreliable suite, a bug with an unknown cause, or a story done on weak proof |
| [X8 – Ship in depth, backlog in](x8-ship-backlog.md) | `ship`, `tracker triage` | Your tracker is input to `clarify`, or you need to explain what `ship` landed |
| [X9 – Harness workshop](x9-harness-workshop.md) | Claude Code: `/context`, subagents, model routing, skills, hooks; AndThen's role agents and rules template | You already run Claude Code and AndThen daily, but cannot predict what your harness loads, routes or enforces. Claude Code only |
| [X10 – Team workspace](x10-team-workspace.md) | A personal home each, then `AGENTS.md`/`CLAUDE.md` pointers and a plugin marketplace for your team | Your team works across several repos, and the agent lacks what no single repo carries |
| [X11 – Remote agent environment](x11-remote-environment.md) | Individual Azure VM and container, reconnect and rebuild checks; Hetzner alternative | Your runs depend on your laptop staying connected, or you cannot explain the agent's host and credential access |
| [X12 – From pushed plan to PR](x12-plan-to-pr.md) | GitHub Actions on X11, `exec-plan --auto`, bounded review/fix loop, `ship --auto` | You already run plans unattended but carry the remote steps between sessions by hand. Not offered until its live rehearsal has passed: ask your facilitator |
| [X13 – Review and fix until clean](x13-review-loop.md) | The COOKBOOK review/fix loop from a coordinating session, why it stops | A `review --fix` asks for a follow-up review, or you run the rounds by hand |

X9, X10, X12 and X5's *Going further* are written for people who already use Claude Code and AndThen every day. X11 is individual: the facilitator prepares your individual environment and temporary course password access before the course. Work on your own VM and container. X12 is individual too, on your own X11 VM. It prepares automated PR creation; C2, C3 and the C4 review remain human gates. Answer keys, tips and reference results sit in collapsed sections: make your guess before you open one. Scripts and examples live next to each lab, in `labs/<exercise>/`.
