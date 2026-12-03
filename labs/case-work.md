# Case work – from brief to first pull request

> **The loop, on your case:** `clarify` (product) → `clarify` (MVP) → `decide` (stack and the MVP's forks) → scaffold → `ui-ux-design` (wireframes, if there is a UI) → `plan` → `exec-plan` → `review --fix` → `ship`
> **You'll produce on Day 2:** a case repo on GitHub with `docs/PRODUCT.md`, the stack as ADRs, a project whose test command passes, and a first pull request that builds the MVP, through gates C1 to C4, merged before Day 3's feature.

You get a one-page brief and build it from an empty repo, alone or in a team of two to four. "Team" on this page includes a team of one. This page takes you from the brief to the first pull request, step by step, and says what each gate checks. The gates themselves are in [`README.md`](README.md#2-case-work), and the deck is [on the course site](https://it-huset.github.io/agentic-engineering-2026/slides/decks/case-work.html).

The same steps with a step rail and checklists: the [Case Work tab of the AndThen Guide](https://it-huset.github.io/agentic-engineering-2026/andthen-guide.html#case).

**The process is the product.** You are judged on the artifact trail and the gates you passed, not on how polished the app is.

| Step | Skills | Output | Gate |
|------|--------|--------|------|
| [1 – Case start](#1--case-start) | `init` | Your repo with the brief, `CLAUDE.md`, the friction label | |
| [2 – Frame the product](#2--frame-the-product) | `clarify` in product mode | `docs/PRODUCT.md` | |
| [3 – Frame the MVP](#3--frame-the-mvp) | `clarify` in feature mode | `docs/specs/<case>/prd.md` | |
| [4 – Decide the stack](#4--decide-the-stack) | `decide` | ADRs in `docs/adrs/`, with door types | |
| [5 – Scaffold](#5--scaffold) | `implement-fix`, `init` | A project with one passing test | **C1**, then **R1** |
| [6 – Branch, then wireframe the screens](#6--branch-then-wireframe-the-screens) | `ui-ux-design`, `domain --mode glossary` | The branch `feat/mvp`, wireframes for a case with a UI, a glossary if needed | |
| [7 – Plan](#7--plan) | `plan` | `plan.json` and a FIS per story | **C2**, then **R2** |
| [8 – Build](#8--build) | `exec-plan`, first story, then the rest | Every story `done` on run proof | **C3** |
| [9 – Review, ship and merge](#9--review-ship-and-merge) | `review --fix`, `ship` | A merged pull request | **C4**, then **R3** |

## How to work

- **In a team, one clone drives each step.** One person types and the others read the artifact and answer the interview together. Change drivers at every step, so that everyone has run a skill before the facilitator picks who explains.
- **In a team, a Definer and a Builder.** From step 7 on, the Definer says what a story must do and when it is good enough, and the Builder runs it. Swap after the first story (step 8).
- **`main` until C1, a branch after it.** Steps 1 to 5 frame the whole product (the brief, `PRODUCT.md`, the MVP's PRD, the stack, the scaffold) and go straight to `main`: C1 approves them at your table. From step 6 on, everything goes on a feature branch and reaches `main` through a pull request, because a plan and its FIS files belong to one branch and one PR, which is what C2 to C4 check.
- **One fresh session per step.** Run `/clear` before each skill. Each skill reads the files the previous one wrote, not the chat.
- **This page's order wins over a `Next` line.** Each skill ends by printing the next command. Where that line points somewhere else, the step says so and gives the reason.
- **The size is a choice you can explain.** At C2 the facilitator asks why the plan has the stories it has, and at the close where the structure was too much or too little.
- **Log friction as it happens.** Each time you correct the agent or the workflow gets in your way, open an issue labelled `friction`, as in the foundation.
- **While a skill runs,** read the last artifact or prepare the next answer. Nobody edits a tracked file or pushes to the branch the run is working on.
- **The recommendation is yours to change.** At C2 the facilitator asks which recommendation you changed and why.

## 1 – Case start

**Input:** the brief from your facilitator. **Output:** your case repo on GitHub, ready for AndThen.

1. **Create the repo.** One repo per case, new and empty, not a fork. It is yours to keep after the course. In the folder where you want it:

   ```bash
   gh repo create <case-repo> --private --clone
   ```

   ```bash
   cd <case-repo>
   ```

2. **Put the brief in the repo, unchanged.** Name the file after your case in a short kebab-case slug, for example `book-club`. The slug becomes the name of your first spec directory, so keep it short.

   ```bash
   mkdir -p docs/case
   ```

   Save the brief as `docs/case/<case>.md`. It is the input for both `clarify` runs and stays as it is. What you learn from it goes into `PRODUCT.md` and the PRD, not back into the brief.

3. **Set up the friction log.** Copy the issue template from your course repo and create the label:

   ```bash
   mkdir -p .github && cp -R <course-repo>/.github/ISSUE_TEMPLATE .github/
   ```

   ```bash
   gh label create friction --description "A row in the friction log" --color D93F0B
   ```

4. **Run `init`.** Start `claude` in the repo, then:

   ```text
   /andthen:init
   ```

   In an empty repo, `init` asks one question: what the project is. Answer with one sentence from the brief's context. It writes `CLAUDE.md` with the Document Index and adds two lines to `.gitignore`. It does not choose a stack and does not read the brief: that comes in steps 2 and 3. When it offers extra documents, take none for now. The skills that need them create them. Do not run `describe`: it maps existing code, and there is none yet.

5. **Let the review report be committed.** Delete the line `*-andthen-*-review-*.md` from `.gitignore`, because the C4 report is part of your trail.

6. **Commit and push.**

   ```bash
   git add docs .github .gitignore CLAUDE.md && git commit -m "Case start: brief, friction log, init" && git push -u origin main
   ```

**Verify:**
- [ ] The repo is on GitHub, and **New issue** offers the friction template
- [ ] `docs/case/<case>.md` holds the brief, unchanged
- [ ] `CLAUDE.md` has the Document Index, and `.gitignore` no longer lists the review reports

## 2 – Frame the product

**Input:** the brief. **Output:** `docs/PRODUCT.md`, the product-level frame that every later skill reads.

The brief describes a whole product: context, users, three to five musts, constraints and a demo goal. `clarify` at **product scope** turns it into `docs/PRODUCT.md`, with the vision, users, non-goals, strategic constraints, roadmap themes and the **Proportionality** facts: the stage (prototype, internal or production), the scale and the standing technical non-goals. `decide`, `plan` and `review` size what they propose against those facts, so a prototype does not get a production architecture.

### Running `clarify` in product mode

`clarify` has two modes and one command. It picks the mode from your words, and it picks **feature** unless something says product:

| `clarify` picks | When |
|-----------------|------|
| **Product** | Your request names it (*"product scope"*, *"the product vision"*), or the input file is named `PRODUCT*.md`, or the text speaks of vision, positioning, product strategy or a product brief |
| **Feature** | Everything else, including a brief whose file name or text does none of the above |

Your brief is a file called `docs/case/<case>.md`, so `clarify` would take it as a feature. Say the mode in the command:

```text
/andthen:clarify product scope: the product vision for docs/case/<case>.md
```

- **Check the mode before you answer anything.** `clarify` states the mode it picked before its first question. It must say product. If it says feature, answer *"product scope"* and it switches.
- **No `--brief`.** That flag writes a short `intent.md` for a feature and is ignored in product mode.
- **What product mode does differently:** it writes `docs/PRODUCT.md`, not a PRD under `docs/specs/`. It asks about the whole product: vision, users, value, principles, non-goals, Proportionality, success metrics, constraints and roadmap themes. It writes no acceptance criteria and runs no reviewer, so C1's three acceptance criteria come from step 3. `PRODUCT.md` does not exist yet (`init` does not create it), so this run writes it fresh.

### Where the brief lands

The interview walks through `PRODUCT.md`'s sections. Most answers are already in the brief. Your job is the gaps it leaves:

| In `PRODUCT.md` | From the brief | What you decide |
|-----------------|----------------|-----------------|
| Vision, Problem Statement | Context | One sentence on what the product changes for whom |
| Target Users & Personas | Users | Which user the MVP serves first |
| Non-Goals, Strategic Constraints | Constraints | What you will not build, including what the brief does not require |
| Proportionality | Metadata: expected size | Stage **prototype** unless the brief says otherwise; scale as the brief gives it; standing technical non-goals |
| Roadmap Themes | The musts | The musts as themes, not features. Which one the MVP takes first is step 3 |
| Success Metrics | Demo goal | What the two-minute demo must show |
| Open Questions | The musts the brief left vague | Leave them open here. Step 3 decides those that touch the MVP |

### Steps

1. Run the command above, and check the mode it states.
2. Answer the interview, using the table above. It is short, because the brief answers most of it, and the gaps in it are left on purpose.
3. Before it writes, `clarify` plays back what it understood and asks you to confirm. Correct it there, not afterwards in the file.
4. Read `docs/PRODUCT.md`: non-goals, constraints and Proportionality first. These lines will push back on every later proposal, so make sure you agree with them. To change something, run the same command again with what to change. With `PRODUCT.md` in place, `clarify` treats your words as a change and updates the file. It does not start over.
5. Commit and push.

**`Next` line:** product scope points at `domain --mode contexts`, the Domain Map. Skip it unless the brief has several clearly separate areas, which is the trigger for [X3](x3-strategic-design.md). Go to step 3.

## 3 – Frame the MVP

**Input:** the brief and `docs/PRODUCT.md`. **Output:** `docs/specs/<case>/prd.md`, the PRD for your first pull request.

### How big is the first feature?

**The first feature is the MVP:** the smallest release that still lets you show the brief's demo goal. Not every must, and nothing beyond the musts.

- **The demo goal sets the size.** Which musts does the two-minute demo need? Those are the MVP. The other musts stay in `PRODUCT.md`'s Roadmap Themes and become Day 3's feature.
- **It must fit one pull request on Day 2.** In practice that is a plan of **two to four stories**: a walking skeleton through every layer, then stories that thicken it. More than four is a conversation with your facilitator before C2.
- **Too much shows up as a big PRD.** If the MVP has more than about ten requirements, or two demos, it is two features. Move one out now. A bigger first plan is the most common way to end Day 2 without a pull request.

### Steps

1. Run `clarify` on the same brief, now in **feature mode**. Say so, so it does not follow the word *product* in `PRODUCT.md`:

   ```text
   /andthen:clarify docs/case/<case>.md – feature scope: the MVP, the musts the demo goal needs. docs/PRODUCT.md is the product frame.
   ```

   Check the mode it states: it must say feature.
2. Answer the interview. The musts the brief left vague are decided here, and the edge cases with them. The skill proposes an MVP boundary. Check it against the demo goal and change it if it is too wide.
3. **Design before planning: yes, if the MVP has screens.** When the MVP adds screens, `clarify` asks whether design runs before planning. For a case with a UI, answer yes: step 6 draws them.
4. **Leave the stack open.** If `clarify` asks about technology, answer that the stack is decided next, with `decide`. `clarify` keeps technical choices out of requirements and records them as open, which is what makes its `Next` line point at `decide`. A constraint that is a real requirement, such as "runs offline" or "no paid services", belongs in the PRD.
5. Read the PRD, starting with **MVP Boundary**, **Out of Scope** and the acceptance criteria. Then ask the session: *"What in this PRD are you least sure of, and what did you assume?"*
6. Commit and push to `main`.

## 4 – Decide the stack

**Input:** the PRD and `docs/PRODUCT.md`. **Output:** ADRs in `docs/adrs/`, each with its door type, registered in `docs/DECISIONS.md`.

No AndThen skill picks a stack for you. The stack binds everything after it and is costly to reverse, which is exactly what `decide` is for. You decide it now, and not before the MVP, because now the trade-off weighs real requirements: the PRD's acceptance criteria, the constraints in `PRODUCT.md`, and the Proportionality facts that keep a prototype from getting a production architecture.

1. `clarify`'s `Next` line is `decide` on your PRD directory. Run it, and add the stack and your constraints, so it is on the list even if the PRD does not name it:

   ```text
   /andthen:decide docs/specs/<case>/ – include the tech stack: language, framework, storage, test runner. Compare at most three options per contested decision. Constraints: what our team knows, runs locally, no paid services.
   ```

2. **It lists the decision points first.** The stack and whatever else the PRD leaves open, such as how data is stored or how users sign in. Drop or merge the points that do not need an ADR, and add any it missed. Then it asks one decision per question, each with a recommendation.
3. **The trade-off.** A contested decision gets a weighted comparison of the options, including the option of the simplest thing that could work. You confirm the criteria and their weights before it recommends. Change a weight if it does not match you: that is the reason you will be asked about at R1.
4. **Door type.** Each decision is labelled a one-way door (costly to reverse) or a two-way door. A one-way door gets a second opinion from a fresh subagent before you confirm it. The language and the storage are usually one-way. A library is usually two-way.
5. **The stack you know is a strong option.** You have three days, and "what we already master" belongs in the trade-off as a criterion with a weight.
6. Accept the ADRs and read each one for four things, because C1 checks all four: **Alternatives Considered** names the options you weighed, **Decision** says which criterion decided, **Consequences** says what the choice costs you, and **Reversal** gives the door type. Ask the session to fill in a missing one before you commit. Commit them with `docs/DECISIONS.md` and push to `main`.

**`Next` line:** usually `plan`. The lab's order wins: scaffold first, so C1 can run the test command.

## 5 – Scaffold

**Input:** the stack ADRs. **Output:** a project that runs, with one passing test and the commands to run both.

This is the smallest size in the loop: one sentence of work, so `implement-fix`, not a plan. It is setup, not a feature, so it does not break "no `exec-plan` before C2".

1. Run:

   ```text
   /andthen:implement-fix "Scaffold the project per the stack ADRs in docs/adrs/: a run command, a test command, and one passing test. No features."
   ```

2. Run `init` again, so it reads the new manifest and writes the run and test commands into `docs/KEY_DEVELOPMENT_COMMANDS.md`:

   ```text
   /andthen:init
   ```

3. Commit and push to `main`.
4. **Prove it on a clean clone.** In another folder, clone the repo and run the test command from `docs/KEY_DEVELOPMENT_COMMANDS.md`. It must pass there, with no setup only your machine has. This is the check C1 runs.

**C1 – Case framed.** Call your facilitator when you have: the repo on GitHub, `docs/PRODUCT.md` with its Proportionality facts, `prd.md` with at least three acceptance criteria, the stack ADRs, each naming the alternatives it weighed, the criterion that decided, a consequence and its door type, and the test command passing on a clean clone. Then comes **R1**: you present the case, the MVP boundary, and the stack decision with its trade-offs.

## 6 – Branch, then wireframe the screens

**Input:** the PRD, after C1. **Output:** the branch for your first pull request, and a wireframe for every screen the MVP adds.

1. **Start the branch.** Everything after C1 belongs to the MVP's pull request: the design for its screens, its plan and its code. AndThen commits to the current branch and ties a plan, its FIS files and its design folders to that branch, so one plan is one branch and one PR.

   ```bash
   git switch main && git pull && git switch -c feat/mvp
   ```

2. **Wireframes, if your case has a UI.** A case with screens gets wireframes before `plan`, every time: a screen nobody has drawn gets decided by the agent while it builds, and you meet its choices at the demo. Run:

   ```text
   /andthen:ui-ux-design wireframes for docs/specs/<case>/
   ```

   - **Wireframes only, no design system.** `clarify`'s `Next` line asks for the design-system mode first when the project has none. The lab's order wins: a design system and clickable mockups belong to [X2](x2-ui-ux.md), not to Day 2.
   - It lists every screen in `docs/wireframes/<feature>/page-inventory.md`, including empty, error and loading states, and writes one grayscale HTML page per screen, plus `index.html` that links them all.
   - **Read them together.** Open `index.html` in a browser. Walk the demo goal through the screens, and check each acceptance criterion against the screen it happens on. A missing state or a step the demo needs is cheaper to fix here than in a story.
   - Commit them. `plan` reads them, so the FIS build these screens rather than ones the agent invents.

   No UI (an API, a CLI, a library)? Skip this step.

3. **A glossary, if `clarify` offered one** or the brief uses two names for one thing: `/andthen:domain --mode glossary`. One name per concept saves a rename in every story ([X1](x1-decide-model.md) goes deeper).

## 7 – Plan

**Input:** the PRD and its ADRs. **Output:** `plan.json` and one FIS per story in `<feature-dir>`.

1. Run:

   ```text
   /andthen:plan docs/specs/<case>/
   ```

2. `plan` decides how many stories there are. With an MVP the first is the walking skeleton. Check the count against step 3: **two to four**. More than that, or an `OVERSIZE:` line, means the MVP is too wide. Narrow the PRD's MVP boundary, and plan again.
3. Read one FIS together: the acceptance scenarios and the proof for each. Every scenario needs a command that proves it. `inspect:` is not runnable proof. For a case with a UI, check that the FIS builds the screens in your wireframes.
4. In a team, pick the Definer and the Builder for the first story.

**C2 – Plan approved.** The facilitator opens `plan.json`, reads one FIS, and asks the picked speaker which command proves a scenario, why the plan has the stories it has, what door type the ADR has, and which recommendation you changed. For a case with a UI, the facilitator also opens the wireframes and asks which screen a chosen scenario happens on. An ADR added since C1, by `decide` or `plan`, names the alternatives weighed, the criterion that decided, a consequence and its door type, like the stack ADRs. **No `exec-plan` before C2.** Then **R2**: the plan and its decisions, to the room.

## 8 – Build

**Input:** the approved plan. **Output:** every story in `plan.json` `done`, each with a quoted proof.

Two runs, not one. The first story is the walking skeleton, and what it teaches changes the stories after it, so it runs alone first.

1. Build the first story:

   ```text
   /andthen:exec-plan docs/specs/<case>/s01-<name>.md
   ```

**C3 – First story green.** The story's row in `plan.json` is `done`, and `verified.summary` quotes a check that ran: the command, the exit status and the result line. "All tests pass" alone does not count. The facilitator runs the command.

2. Reflect: what did the first story teach that the next FIS does not know? Change or confirm the next FIS. In a team, swap Definer and Builder.
3. Build the rest:

   ```text
   /andthen:exec-plan docs/specs/<case>/plan.json
   ```

   It runs only the stories still `pending`, one fresh subagent each, then verifies them together. A failed story stops the stories that depend on it, and the report gives the way out.
4. Go on to step 9 only when every story's row is `done`. `git log --oneline` shows one commit per story.

## 9 – Review, ship and merge

**Input:** every story `done`. **Output:** a merged pull request.

1. Review the whole feature:

   ```text
   /andthen:review --fix docs/specs/<case>/plan.json
   ```

2. Commit the review report (step 1 made that possible).

**C4 – Review passed.** Show the facilitator the report before you ship: the verdict is `PASS` on every lens (or `FAIL` marked `Remediated`, with its findings resolved), and no CRITICAL or HIGH finding is open.

3. Ship:

   ```text
   /andthen:ship docs/specs/<case>/plan.json
   ```

   It asks once before the push. Answer **push** and **keep** the plan bundle and any design folders, because in case work the trail is the product (the opposite of the foundation). If a story is not `done`, `ship` names it and asks whether to ship anyway: answer no, and finish it in step 8.

Day 2 ends with **R3**: your PR on GitHub, or the gate that stopped you, which is your first task on Day 3.

4. **Merge after R3.** On GitHub, merge the PR with **Create a merge commit**, not squash, so each story's commit stays in `main`'s history. Then update your clone:

   ```bash
   git switch main && git pull
   ```

   Merge before Day 3's feature starts: its `clarify` and the architecture check both work on the merged `main`.

## Day 3 – the next pull request

The musts left in `PRODUCT.md`'s Roadmap Themes become the next feature, and it runs the same loop from the merged `main`:

1. On `main`: `clarify` in feature mode, with a one-line description of the feature as the input, so its spec gets its own directory under `docs/specs/`. Then `decide` if its `Next` line says so. Commit and push.
2. A new branch: `git switch -c feat/<feature>`.
3. Wireframes for new screens (step 6), then `plan` and **C2** (step 7).
4. `exec-plan` on the first story, **C3**, then `exec-plan` on the plan for the rest (step 8).
5. `review --fix`, **C4**, `ship`, then merge (step 9).
 **R4** at midday presents the second plan, what you changed after the first, and the architecture check below. If you finish early, take the next must. Never polish an approved story. The day closes with **C5** and **R5**: see [`README.md`](README.md#2-case-work) and Slide 8 of the deck.

### The architecture check, before R4

The ADRs say what you meant to build. After the first pull request, the code says what you built. `describe` maps code that exists, so now it has something to map. Once the MVP's PR is merged, on `main`:

```text
/andthen:describe
```

It writes `docs/ARCHITECTURE.md` (how the parts fit, from the code), and `docs/decisions-discovered.md`, the decisions the code makes that no document records. Read them:

- **Does the structure match the ADRs?** A module, a dependency or a data store that no ADR mentions is a decision somebody made without the team.
- **Which discovered decisions matter?** Its `Next` line is `decide` on `docs/decisions-discovered.md`. Run it for the ones that bind beyond one story or are costly to reverse, and let the rest stand as discovered.
- **At R4,** show one discovered decision and what you did with it: a new ADR, a fix in the next plan, or a deliberate "it stands".

Commit `docs/ARCHITECTURE.md` and any new ADRs before the second plan, so its FIS authors read them.

## Where things live

| File | Written by | What it is |
|------|------------|------------|
| `docs/case/<case>.md` | You, step 1 | The brief, unchanged |
| `CLAUDE.md` | `init` | The rules file and the Document Index, read every turn |
| `docs/PRODUCT.md` | `clarify` at product scope | The vision, users, non-goals, constraints and Proportionality |
| `docs/adrs/`, `docs/DECISIONS.md` | `decide` | One ADR per decision with its door type, and the register |
| `docs/KEY_DEVELOPMENT_COMMANDS.md` | `init`, after the scaffold | The run and test commands |
| `docs/ARCHITECTURE.md`, `docs/decisions-discovered.md` | `describe`, Day 3 | The structure as built, and decisions the code makes that no ADR records |
| `docs/specs/<case>/prd.md` | `clarify` at feature scope | The MVP's requirements. It outlives the branch |
| `docs/wireframes/<feature>/` | `ui-ux-design`, step 6 | One HTML wireframe per screen, `page-inventory.md`, `index.html` |
| `docs/specs/<case>/plan.json`, `s{NN}-<name>.md` | `plan` | The plan and a FIS per story |
| Issues labelled `friction` | You | The friction log, outside the working tree |

## Common pitfalls

| Pitfall | What to do instead |
|---------|--------------------|
| Running `describe` on the empty repo | Skip it. It maps code you already have. |
| Starting the feature branch at the case start, or working the plan on `main` | `main` until C1, then a branch. The PR is the plan, nothing more and nothing less. |
| One `clarify` run straight to a PRD of the whole brief | First product scope for `PRODUCT.md`, then feature scope for the MVP. |
| Editing `PRODUCT.md` by hand after step 2 | Fine for a typo. For content, run step 2's command again with the change, so it is asked and played back. |
| `clarify` on the brief comes back with a PRD under `docs/specs/` in step 2 | It ran in feature mode. Delete that directory and run step 2's command again, with the words *product scope*. |
| Taking the stack the agent recommends without a reason of your own | Write your reason into the ADR. The picked speaker will be asked for it at R1. |
| Deciding the stack before the MVP's PRD exists | The trade-off needs requirements to weigh. Product, then MVP, then `decide`. |
| Settling every technical choice in step 4 | The stack and the forks that bind beyond one story. `plan` settles story-local choices. |
| An MVP with all the musts | The demo goal sets the size. What does not fit one PR on Day 2 is Day 3's feature. |
| Code before C2 | Stop and do C2. The scaffold is the only code before it. |
| The whole plan in one run | The first story alone, C3, then the rest. The first story is the one that teaches the others. |
| `ship` with a story not `done` | Answer no when `ship` asks. Finish the story in step 8 first. |
| Day 3's feature started before the MVP's PR is merged | Merge first, with a merge commit, and pull `main`. |
| Planning a UI case without wireframes | Step 6 first. `plan` then builds your screens, not ones the agent invents. |
| A design system or mockups on Day 2 | Wireframes are enough for the MVP. The rest is [X2](x2-ui-ux.md). |
| "It works, look at the app" | The gates start in the files. The app opens last. |
