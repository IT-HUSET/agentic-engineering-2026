# Case work – The process is the product (slide source)

> **Loop step:** the whole loop on a case · **AndThen skill:** the loop's skills, routed by `now-what` · **Worked feature:** the team's case (a prepared case, built in the team's new repo)
> **Shape:** kickoff deck, not a Principle → Verify step. Shown at the start of the case days, and what we look for (Slide 8) stays on screen from then on.

Format: one `---` per slide. Speaker notes in `> notes:`. Sparse on-slide text.

---

## Slide 1 – Where we are: the loop, again, on your case

`clarify` → [`decide`] → `plan` → `exec-plan` → `review --fix` → `ship`

The foundation ran the loop once, on a feature we chose. Now you run it on a **case**, in your team, with five gates that say when a step is really done.

> notes: Recap in one breath: you have been through clarify, decide, plan, exec-plan, review and ship once, on shared lists. What changes now is the owner (the team), the size (more than one story) and the checking (gates a facilitator approves against the files). Hand out the briefs: one prepared case per team, built from an empty repo (D15). The case start comes first on day 2 (D44), step by step in `labs/case-work.md`. Keep this slide short, the energy is "go".

---

## Slide 2 – The one idea

> **The process is the product.**
>
> You deliver the artifact trail and the gates you passed. The app is the evidence that the trail held, not the goal. A half-built case with every gate passed beats a polished app built around C2.

> notes: Say this at kickoff and let it stand on the gate board all three days (D24). Why: at the Caseathon in September the best-looking screen won the room and turned the lesson upside down (playbook `docs/caseathon-facilitering.md`, R6). With three days there is time to polish, so the temptation is bigger. This idea decides what the facilitator asks for at every checkpoint: files first, the app last. Slide 8, what we look for, encodes it.

---

## Slide 3 – The case loop

`clarify` → [`decide` · `domain` · `ui-ux-design`] → `plan` → `exec-plan` → `review --fix` → `ship`

- The brackets are the **design step**, sized to the work: `decide` when a choice is contested (C2 reads its ADRs), **wireframes with `ui-ux-design` for every case with a UI**, before `plan`, and `domain` when the brief's design hooks fire (X1, X3).
- **Day 2 starts the product, on `main`.** `clarify` in product mode writes `PRODUCT.md` (say *product scope* in the command, or it picks feature), `clarify` in feature mode frames the MVP, `decide` weighs the stack against it, `implement-fix` scaffolds it. After C1, a branch for the MVP's plan: [`labs/case-work.md`](../labs/case-work.md).
- Each story runs in a **fresh session** once its FIS is approved. Between stories you reflect (F5).
- After the last story: `review --fix` over `plan.json`, then `ship`.
- **Size first.** A sentence is `implement-fix`, one feature is `plan` with one story, several features are `plan` with several. Small things take the smallest size.

> notes: A case is an outer loop; each story is an inner loop. HITL work (you are the input): the `clarify` interview, approving the PRD and the ADRs, the reflection between stories, the PR. Each story runs AFK once its FIS is approved (PB §2, §6). Caseathon skipped `plan` and `exec-plan` because one day was too short; three days run them fully on every case. `now-what` routes when a team is unsure which skill is next. The sizing is theirs: it goes in the sizing log before the work starts.

---

## Slide 4 – Two logs, as GitHub issues

- **Friction log.** One issue per row, labelled `friction`, the way you kept it in the foundation. Written when you correct the agent: what happened, what should have happened, where the fix belongs.
- **Sizing log.** One issue per piece of work, labelled `sizing`: its size, the path you chose, and afterwards **right, too much or too little**.

Both are read at C2 and C5. At **every presentation** your team reads one friction row aloud and says where its fix belongs.

> notes: Issues in the case repo (D35): the team copies `.github/ISSUE_TEMPLATE/` from the participant repo and creates the two labels at the case start. A row is closed only when its fix exists, so the open rows are what is left. One row read aloud at each of R1 to R5 is what keeps the log alive; a team with no row since the last presentation gets the question "when did you last correct the agent?". Outside the working tree on purpose: anything in a working tree eventually lands in an agent's context, and a raw log reads like instructions (PB §14). The weekly or end-of-case pass routes each friction line to a test, a spec, a rules-file line or a skill, and clears it. The sizing log makes right-sizing concrete: the team sizes work up front and judges the size afterwards, which feeds the retrospective. The templates are in the participant repo's `.github/ISSUE_TEMPLATE/`; the rest of the case kit (`case-kit/`) is not built yet.

---

## Slide 5 – Five gates, each with an artifact

| Gate | Artifact | Approved when |
|------|----------|---------------|
| **C1** Case framed | case repo on GitHub, `PRODUCT.md` with Proportionality facts, stack ADRs, `prd.md` | three acceptance criteria, each stack ADR names alternatives, deciding criterion, consequence and door type, test command passes on a clean clone, sizing choice written |
| **C2** Plan approved *(per PR)* | `plan.json`, a FIS per story, ADRs, wireframes for a case with a UI | every scenario has a runnable proof, no open `OVERSIZE:`, each new ADR as at C1, every screen has a wireframe, first plan fits one PR on day 2 |
| **C3** First story green *(per PR)* | the story's row `done` with `verified.summary`, `Reviewed:` line, commit | summary quotes a run check, next FIS changed or confirmed |
| **C4** PR open *(per PR)* | `review --fix` report, PR opened by `ship` | `PASS` on every lens (or `FAIL` marked `Remediated` with its findings resolved), no open CRITICAL or HIGH (`DEFERRED` counts as open), PR text states proof per story and door type |
| **C5** Finished | repo with all PRs, demo, friction and sizing logs | the demo shows the six things on Slide 8, one friction line names a harness change |

The facilitator approves a gate **at your table** when you are ready. Five times in the three days, every team **presents to the room**: decisions, solution, consequences and trade-offs, as at a whiteboard, and which gates it has passed. The facilitator picks who explains.

> notes: C1 and C5 gate the case, C2 to C4 gate every PR: AndThen ties a `plan.json` and its FIS to a branch, so one PR is one plan. A case can give several PRs, but the first is open on day 2. Two layers (D26): gates are approved at the table in the team's own pace, and five presentations to the whole room (R1 to R5, next slide) sync everyone. In both, the facilitator picks at random who explains, so nobody can leave the understanding to a teammate. The facilitator approves each gate against the files, never against a claim: C1 against the artifacts, C2 against `plan.json` and one FIS, C3 by running the summary command, C4 by reading the PR text on GitHub, C5 against the six things on Slide 8 (D13). A team that is not green at a gate gets a facilitator at the table. Paths are AndThen's standard: `docs/specs/<slug>/` holds `prd.md`, `plan.json` and `s{NN}-<name>.md`; ADRs go in `docs/adrs/`.

---

## Slide 6 – Day by day

| Day | Focus |
|-----|-------|
| **1** | Foundation: the loop for one feature, once |
| **2** | **Case start**: your repo, `PRODUCT.md`, the MVP's PRD, the stack, a scaffold, **C1** · **R1** in the morning: the case framed · **C2** · **R2** midday: the plan and its decisions · **C3, C4** and the first PR · **R3** at the end of the day |
| **3** | Next PR through C2 to C4 · **R4** midday: what changed, what you learned, and the architecture check (`describe` on the merged MVP) · **C5** · catalog deepening if there is time · **R5**: final presentation and demo |

> notes: This placement is a recommendation, not a timetable (D44: the foundation takes day 1, and the case start, `clarify`, C1 and R1 open day 2). The first plan is the MVP, sized by the brief's demo goal to two to four stories (D44): what does not fit one PR on day 2 becomes the next plan, not a bigger first plan. A team that finishes early takes the next feature from its backlog through the same gates, never polishing an approved story. Facilitator ratio: one per two or three teams, and the sizing log is read at C2 and C5.

---

## Slide 7 – Day 2 is the case day

Goal: a **first PR**, opened through C2, C3 and C4.

- The **gate board** drives the day, not the keyboard.
- **No `exec-plan` before C2 is approved.**
- C3 is the proof gate: `done` with a quoted summary. "Looks right" and a bare exit code do not count.
- No `ship` without C4: the verdict first (`PASS` on every lens), then the PR.
- The facilitator says **"show the artifact"**, not "show the app".
- The day ends with R3 and an updated board.

> notes: Day 2 is where teams are tempted to jump to code, so facilitation presses hardest here (D24). The day opens with the case start, `clarify` on the MVP, C1 and R1 (D44); the board shows each team where it stands and which gate is next. C2: the team presents the plan and its decisions; the facilitator opens `plan.json`, reads one FIS, asks the picked speaker which command proves a chosen scenario and whether the plan fits one PR today. A team that codes before C2 is stopped and does C2 first. C3: the facilitator runs the summary command on one story per team. C4: read the PR text on GitHub for purpose, proof per story and door type. Checkpoint talk starts in the files; the app opens last. A team with no PR names the gate that stopped it, and that is its first task on day 3.

---

## Slide 8 – What we look for

- **The demo does what the PRD promised.** The musts, no bonus features.
- **Every story is done on a quoted run.** `verified.summary`, built in a fresh session.
- **The review caught something before the demo.** Fixed, or parked in Note on purpose.
- **One friction line names a concrete change.** The next change to your harness.
- **The sizing choice holds up.** At least one line says "too much" or "too little".
- **Anyone on the team can explain it.** The picked speaker explains a decision, its consequences and trade-offs.

No points, no form: we talk it through at R5. The shiniest screen wins nothing here, and neither does the feature count.

> notes: Show this from kickoff and leave it up, so nobody aims at the wrong target (Caseathon D4 and R6). The six are the process in six lines, and each has an artifact or a person behind it: PRD and demo, `plan.json` rows, the review report, the friction log, the sizing log, and the speaker the facilitator picks (D26). No scores, on purpose (D24): you walk the six with the team at R5 and C5, and a gap is a question to ask, not a point lost. The glossy screen is deliberately not on the list.

---

## Slide 9 – Pull from the catalog when a trigger fires

| Exercise | Pull it when |
|----------|--------------|
| **X1** Decide and model | `clarify` showed a fork in the road, or two names for one thing |
| **X2** UI/UX | the case needs more than the MVP's wireframes: a design system, mockups, a built screen checked |
| **X3** Strategic design | several subdomains, or an unclear module boundary |
| **X4** Show and publish the plan | someone outside the session must read the plan, or it goes to a tracker |
| **X5** Parallelize, run unattended | after C3, with two stories that do not depend on each other |
| **X6** Context, brownfield, maintenance | the case starts from existing code, or context rots between days |
| **X7** Trust the tests | the suite is unreliable, a bug has an unknown cause, a story is done on weak proof |
| **X8** Ship in depth, backlog in | the tracker feeds `clarify`, or you need Learnings landing explained |

Go deeper at the end of day 3 if there is time, or earlier when a trigger fires. Nothing is assigned, and your facilitator may point at a trigger.

> notes: The catalog is deepening the team picks (D17): at the end of day 3 if there is time, earlier when the case needs it or the team is curious. Nothing is assigned. The trigger is an observable fact in the team's artifacts, and the facilitator can point at it at the table; that tip carries the risk of a case that needs X2 or X7 and never opens it. X1 and X3 apply the day 1 talks, they do not teach the theory (D22). An exercise is not a gate: pulling one does not skip C2 to C4. The exercises are in `labs/x1-*.md` to `x8-*.md`.

---

## Slide 10 – The close

1. **Demo.** Show the six things from Slide 8.
2. **Harvest the friction log.** Route each line to a test, a spec, a rules file or a skill.
3. **Sizing retrospective.** Where was the structure too much or too little?
4. **After the course.** One change per person in their own harness.
5. **Landing.** `ship` has landed the Learnings. Take the case repo with its PRs and plan bundles.

> notes: Route the friction lines down the table in PB §14: a sensor first, then a skill, a reusable prompt, a doc the rules file indexes, a rules-file line, and "nowhere" when it happened once and the cause is fixed. The sizing retrospective reads the sizing logs side by side. "After the course" is one concrete change per participant (PB §15 for a team rollout). Landing: the case repo on GitHub with all PRs is what the team keeps; whether the plan bundles are in `main` follows Slide 4 of F7 (kept by answering keep to `ship`'s question, or in history through a merge commit after a delete).

---

## Slide 11 – Done when C5 is passed

- [ ] C1 passed, and C2 to C4 for every PR, shown on the gate board
- [ ] The demo showed the six things from Slide 8, with the PRD as the yardstick
- [ ] A friction line names a concrete change to your harness
- [ ] The sizing log is complete, with at least one "too much" or "too little"
- [ ] The case repo is on GitHub with its PRs, and you know your one change for after the course

> notes: This is C5. The facilitator closes the gate board and checks the last row against Slide 8. Send-off: the workflow is the durable skill and the tool its current best implementation. AndThen will look different in six months, the loop and the habit of sizing it will not.
