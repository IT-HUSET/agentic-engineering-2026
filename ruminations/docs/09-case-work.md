---
title: Case Work
tab: Case Work
token: case
order: 9
depends_on: [shared/icons.md]
source: labs/case-work.md
---

# Case Work

Eyebrow: Labs · Part 2

## Take a brief to a merged pull request

Component: "merged pull request" in the title is set in the accent colour.

You get a one-page brief and build it from an empty repo, alone or in a team of two to four; "team" includes a team of one. Nine steps take you from the brief to the first pull request, and every gate checks the files, not the running app. The process is the product: you are judged on the artifact trail and the gates you passed, not on how polished the app is.

Component: under the lead, three facts as small labelled chips, then two link buttons: the first filled, the second outlined.

- Starts from: a one-page brief and an empty repo
- Branch: `main` until C1, then `feat/mvp`
- Day 2 ends with: a first pull request that builds the MVP, through gates C1 to C4, merged before Day 3's feature

Button: Read the full guide on GitHub → (https://github.com/IT-HUSET/agentic-engineering-2026/blob/main/labs/case-work.md)
Button: Open the deck → (https://it-huset.github.io/agentic-engineering-2026/slides/decks/case-work.html)

## How to work as a team

Component: one compact box, condensed from labs/case-work.md, built like the box on the Foundation Lab tab. Each `Group:` line starts a row: its label sits in a narrow left column, styled like the Input label on a step card, and its items in the right column. Each item opens with its bold lead-in and shows its text up to the first sentence break past 18 words; a longer rest folds behind "More", as on the step cards. No cards, numbers or tip box.

Group: In a team

- **One clone drives each step.** One person types and the others read the artifact and answer the interview together. Change drivers at every step, so that everyone has run a skill before the facilitator picks who explains.
- **A Definer and a Builder.** From step 7 on, the Definer says what a story must do and when it is good enough, and the Builder runs it. Swap after the first story (step 8).

Group: In every step

- **One fresh session per step.** Run `/clear` before each skill. Each skill reads the files the previous one wrote, not the chat.
- **This guide's order wins over a `Next` line.** Each skill ends by printing the next command. Where that line points somewhere else, the step says so and gives the reason.
- **The recommendation is yours to change.** At C2 the facilitator asks which recommendation you changed and why.
- **The size is a choice you can explain.** At C2 the facilitator asks why the plan has the stories it has, and at the close where the structure was too much or too little.
- **Log friction as it happens.** Each time you correct the agent or the workflow gets in your way, open an issue labelled `friction`, as in the foundation.

Group: Branches

- **`main` until C1, a branch after it.** Steps 1 to 5 frame the whole product (the brief, `PRODUCT.md`, the MVP's PRD, the stack, the scaffold) and go straight to `main`: C1 approves them at your table. From step 6 on, everything goes on a feature branch and reaches `main` through a pull request, because a plan and its FIS files belong to one branch and one PR, which is what C2 to C4 check.

Group: While a skill runs

- **While a skill runs,** read the last artifact or prepare the next answer. Nobody edits a tracked file or pushes to the branch the run is working on.

## How big is the first feature?

Eyebrow: Step 3

Component: three white cards with rust numerals 01–03, like the Core Loop rules.

The first feature is the MVP: the smallest release that still lets you show the brief's demo goal. Not every must, and nothing beyond the musts.

1. **The demo goal sets the size.** Which musts does the two-minute demo need? Those are the MVP. The other musts stay in `PRODUCT.md`'s Roadmap Themes and become Day 3's feature.
2. **It must fit one pull request on Day 2.** In practice that is a plan of two to four stories: a walking skeleton through every layer, then stories that thicken it. More than four is a conversation with your facilitator before C2.
3. **Too much shows up as a big PRD.** If the MVP has more than about ten requirements, or two demos, it is two features. Move one out now. A bigger first plan is the most common way to end Day 2 without a pull request.

## The nine steps (1–9)

Interactive component: the Foundation Lab's step rail and step card, for nine steps numbered 1 to 9, rendered by the same code as the lab (the page's data is `var CASE`, the lab's is `var LAB`) and with its own Verify ticks. Each rail pill shows the number and the title, the step's output under it, and, for a step that ends in a gate or a presentation, a small tag with the codes (`C1 · R1`). Selecting a step shows its card, tinted by the step's Tint, in two columns, as in the lab: the number, Skills, Title, Input, the green start rule, the Steps as a numbered list with each step's commands, Prompt and Text lines under it, and the Stop lines between the steps. The side column has the Output box, the Verify checklist, a Gate box and Previous / Next buttons; it has no Studio box, Sizing check or Going deeper. Each `Gate:` field (code · name · text) is one entry in the Gate box: the code and name in bold, then the text. A code that starts with C is a gate your facilitator approves at your table, one that starts with R is a presentation to the room. A step without a Gate field has no Gate box. Each command box starts hidden behind a "Show command" button. Under 860 px the columns stack.

Component: Verify items are checkboxes. Ticks are remembered in this browser only, apart from the Foundation Lab's, and shared by both languages. A progress line above the rail counts the ticks across all steps, with a Reset button. Each pill shows its own count when at least one box is ticked.

Hint under the card: Pick a step on the rail, or use the arrow keys. Tick the checks as you go; they stay in this browser.

### 1 – Case start

- Tint: rust
- Skills: init
- Input: The brief from your facilitator.
- Output: folder · Your case repo · Your repo on GitHub with the brief, CLAUDE.md and the friction label, ready for AndThen.
- Command: `gh repo create <case-repo> --private --clone` (1. Create the repo: new and empty, not a fork. Run it in the folder where you want it)
- Command: `cd <case-repo>` (1. Go into it)
- Command: `mkdir -p docs/case` (2. Make room for the brief, then save it as docs/case/<case>.md)
- Command: `mkdir -p .github && cp -R <course-repo>/.github/ISSUE_TEMPLATE .github/` (3. Copy the issue template from your course repo)
- Command: `gh label create friction --description "A row in the friction log" --color D93F0B` (3. Create the label)
- Command: `/andthen:init` (4. Start claude in the repo, then run init)
- Command: `git add docs .github .gitignore CLAUDE.md && git commit -m "Case start: brief, friction log, init" && git push -u origin main` (6. Commit and push)

Steps:

1. **Create the repo.** One repo per case, new and empty, not a fork. It is yours to keep after the course.
2. **Put the brief in the repo, unchanged.** Name the file after your case in a short kebab-case slug, for example `book-club`: the slug becomes the name of your first spec directory. Save the brief as `docs/case/<case>.md`. It is the input for both `clarify` runs and stays as it is: what you learn from it goes into `PRODUCT.md` and the PRD, not back into the brief.
3. **Set up the friction log.** Copy the issue template from your course repo and create the label.
4. **Run `init`.** In an empty repo it asks one question: what the project is. Answer with one sentence from the brief's context. It does not choose a stack and does not read the brief. When it offers extra documents, take none for now, and do not run `describe`: it maps existing code, and there is none yet.
5. **Let the review report be committed.** Delete the line `*-andthen-*-review-*.md` from `.gitignore`, because the C4 report is part of your trail.
6. **Commit and push.**

Verify:

- The repo is on GitHub, and **New issue** offers the friction template.
- `docs/case/<case>.md` holds the brief, unchanged.
- `CLAUDE.md` has the Document Index, and `.gitignore` no longer lists the review reports.

### 2 – Frame the product

- Tint: red
- Skills: clarify
- Input: The brief.
- Output: doc · docs/PRODUCT.md · The product-level frame that every later skill reads: vision, users, non-goals, constraints and the Proportionality facts.
- Command: `/andthen:clarify product scope: the product vision for docs/case/<case>.md` (1. Name the mode in the command: a brief file is taken as a feature. In a fresh session)
- Text: 2. The brief answers most of the interview. Your job is the gaps: which user the MVP serves first, what you will not build, the stage (prototype unless the brief says otherwise) and what the two-minute demo must show
- Text: 5. `Next` line: product scope points at `domain --mode contexts`. Skip it unless the brief has several clearly separate areas (X3). Go to step 3

Steps:

1. **Run the command and check the mode.** `clarify` picks feature unless something says product, and it states the mode before its first question. It must say product. If it says feature, answer "product scope" and it switches. No `--brief`: that flag is ignored in product mode.
2. **Answer the interview.** Most answers are already in the brief, and the gaps in it are left on purpose. Leave the musts the brief left vague open here: step 3 decides those that touch the MVP.
3. **Correct it before it writes.** `clarify` plays back what it understood and asks you to confirm. Correct it there, not afterwards in the file.
4. **Read `docs/PRODUCT.md`.** Non-goals, constraints and Proportionality first: these lines push back on every later proposal, so make sure you agree with them. To change something, run the same command again with what to change: `clarify` updates the file and does not start over.
5. **Commit and push.**

Verify:

- `clarify` stated product mode before its first question, and there is no PRD under `docs/specs/` yet.
- `docs/PRODUCT.md` has the vision, users, non-goals, constraints and Proportionality (stage, scale and the standing technical non-goals).
- Roadmap Themes hold the musts as themes, not features.
- You agree with the non-goals, the constraints and Proportionality.

### 3 – Frame the MVP

- Tint: cream
- Skills: clarify
- Input: The brief and `docs/PRODUCT.md`.
- Output: doc · prd.md · docs/specs/<case>/prd.md, the PRD for your first pull request.
- Command: `/andthen:clarify docs/case/<case>.md – feature scope: the MVP, the musts the demo goal needs. docs/PRODUCT.md is the product frame.` (1. Same brief, now in feature mode, so it does not follow the word product in PRODUCT.md. In a fresh session)
- Prompt: What in this PRD are you least sure of, and what did you assume? (5. Ask the session after you have read the PRD)

Steps:

1. **Run `clarify` on the same brief, now in feature mode.** Say so in the command. Check the mode it states: it must say feature.
2. **Answer the interview.** The musts the brief left vague are decided here, and the edge cases with them. The skill proposes an MVP boundary: check it against the demo goal and change it if it is too wide.
3. **Design before planning: yes, if the MVP has screens.** When it asks whether design runs before planning, answer yes for a case with a UI: step 6 draws them.
4. **Leave the stack open.** If `clarify` asks about technology, answer that the stack is decided next, with `decide`. A constraint that is a real requirement, such as "runs offline" or "no paid services", belongs in the PRD.
5. **Read the PRD.** Start with MVP Boundary, Out of Scope and the acceptance criteria. Then ask the session what it is least sure of.
6. **Commit and push to `main`.**

Verify:

- The MVP is what the demo goal needs: not every must, and nothing beyond the musts.
- At most about ten requirements and one demo. More is two features: move one out now.
- At least three acceptance criteria (C1 checks).
- The stack is not in the PRD. Only a constraint that is a real requirement is.

### 4 – Decide the stack

- Tint: green
- Skills: decide
- Input: The PRD and `docs/PRODUCT.md`.
- Output: seal · ADRs · ADRs in docs/adrs/, each with its door type, registered in docs/DECISIONS.md.
- Command: `/andthen:decide docs/specs/<case>/ – include the tech stack: language, framework, storage, test runner. Compare at most three options per contested decision. Constraints: what our team knows, runs locally, no paid services.` (1. clarify's Next line is decide on your PRD directory. Add the stack and your constraints, so it is on the list even if the PRD does not name it)
- Text: 5. `Next` line: usually `plan`. This guide's order wins: scaffold first, so C1 can run the test command

Steps:

1. **Run `decide` on the PRD directory.** No AndThen skill picks a stack for you: the stack binds everything after it and is costly to reverse, which is what `decide` is for. You decide it now, and not before the MVP, because now the trade-off weighs real requirements.
2. **Check its list of decision points first.** The stack and whatever else the PRD leaves open, such as how data is stored or how users sign in. Drop or merge the points that do not need an ADR, and add any it missed. Then it asks one decision per question, each with a recommendation.
3. **Weigh the trade-off.** A contested decision gets a weighted comparison of the options, including the simplest thing that could work. You confirm the criteria and their weights before it recommends: change a weight if it does not match you, because that is what you will be asked about at R1. The stack you know is a strong option: "what we already master" belongs in the trade-off as a criterion with a weight.
4. **Read the door type.** Each decision is labelled a one-way door (costly to reverse) or a two-way door. A one-way door gets a second opinion from a fresh subagent before you confirm it. The language and the storage are usually one-way, a library two-way.
5. **Read each ADR for four things, because C1 checks all four.** Alternatives Considered names the options you weighed, Decision says which criterion decided, Consequences says what the choice costs you, and Reversal gives the door type. Ask the session to fill in a missing one before you commit. Commit the ADRs with `docs/DECISIONS.md` and push to `main`.

Verify:

- Every ADR's Alternatives Considered names the options you weighed.
- Every Decision says which criterion decided.
- Every Consequences says what the choice costs you.
- Every Reversal gives the door type.
- You wrote a reason of your own for the stack into its ADR, not only the agent's recommendation.

### 5 – Scaffold

- Tint: teal
- Skills: implement-fix, init
- Input: The stack ADRs.
- Output: code · Scaffold and one test · A project that runs, with one passing test and the commands to run both.
- Command: `/andthen:implement-fix "Scaffold the project per the stack ADRs in docs/adrs/: a run command, a test command, and one passing test. No features."` (1. Scaffold)
- Command: `/andthen:init` (2. Run init again, so it reads the new manifest and writes the run and test commands into docs/KEY_DEVELOPMENT_COMMANDS.md)
- Gate: C1 · Case framed · Call your facilitator when you have: the repo on GitHub, `docs/PRODUCT.md` with its Proportionality facts, `prd.md` with at least three acceptance criteria, the stack ADRs, each naming the alternatives it weighed, the criterion that decided, a consequence and its door type, and the test command passing on a clean clone.
- Gate: R1 · Presentation · You present the case, the MVP boundary, and the stack decision with its trade-offs.
- Stop: **Stop at C1.** Go on only when your facilitator has approved it: from step 6 on, the work goes on a branch.

Steps:

1. **Scaffold with `implement-fix`.** This is the smallest size in the loop: one sentence of work, not a plan. It is setup, not a feature, so it does not break "no `exec-plan` before C2".
2. **Run `init` again.** It reads the new manifest and writes the run and test commands into `docs/KEY_DEVELOPMENT_COMMANDS.md`.
3. **Commit and push to `main`.**
4. **Prove it on a clean clone.** In another folder, clone the repo and run the test command from `docs/KEY_DEVELOPMENT_COMMANDS.md`. It must pass there, with no setup only your machine has. This is the check C1 runs.

Stop line: the step's Stop text sits here, after the last step.

Verify:

- The test command from `docs/KEY_DEVELOPMENT_COMMANDS.md` passes on a clean clone.
- The scaffold is the only code: a run command, a test command and one passing test, no features.
- Everything C1 lists exists in the repo, and you can say it in one breath.

### 6 – Branch, then wireframe the screens

- Tint: lav
- Skills: ui-ux-design, domain --mode glossary
- Input: The PRD, after C1.
- Output: wireframe · Branch and wireframes · The branch feat/mvp, a wireframe for every screen the MVP adds, and a glossary if needed.
- Command: `git switch main && git pull && git switch -c feat/mvp` (1. Start the branch)
- Command: `/andthen:ui-ux-design wireframes for docs/specs/<case>/` (2. Wireframes, if your case has a UI)
- Command: `/andthen:domain --mode glossary` (3. A glossary, if clarify offered one or the brief uses two names for one thing)

Steps:

1. **Start the branch.** Everything after C1 belongs to the MVP's pull request: the design for its screens, its plan and its code. AndThen commits to the current branch and ties a plan, its FIS files and its design folders to that branch, so one plan is one branch and one PR.
2. **Wireframes, if your case has a UI.** A screen nobody has drawn gets decided by the agent while it builds, and you meet its choices at the demo. Wireframes only, no design system: that and clickable mockups belong to X2, not to Day 2. The run lists every screen in `docs/wireframes/<feature>/page-inventory.md`, including empty, error and loading states, and writes one grayscale HTML page per screen plus an `index.html` that links them all. Read them together: open `index.html`, walk the demo goal through the screens, and check each acceptance criterion against the screen it happens on. A missing state is cheaper to fix here than in a story. Commit them: `plan` reads them. No UI (an API, a CLI, a library)? Skip this.
3. **A glossary, if `clarify` offered one** or the brief uses two names for one thing. One name per concept saves a rename in every story (X1 goes deeper).

Verify:

- You are on `feat/mvp`, not on `main`.
- For a case with a UI: `index.html` links a wireframe for every screen, including empty, error and loading states, and they are committed.
- Each acceptance criterion maps to the screen it happens on.

### 7 – Plan

- Tint: rust
- Skills: plan
- Input: The PRD and its ADRs.
- Output: stack · plan.json and a FIS per story · plan.json and one FIS per story in the feature directory.
- Command: `/andthen:plan docs/specs/<case>/` (1. Plan the PRD, in a fresh session)
- Gate: C2 · Plan approved · The facilitator opens `plan.json`, reads one FIS, and asks the picked speaker which command proves a scenario, why the plan has the stories it has, what door type the ADR has, and which recommendation you changed. For a case with a UI, the facilitator also opens the wireframes and asks which screen a chosen scenario happens on. An ADR added since C1, by `decide` or `plan`, names the alternatives weighed, the criterion that decided, a consequence and its door type, like the stack ADRs. **No `exec-plan` before C2.**
- Gate: R2 · Presentation · The plan and its decisions, to the room.
- Stop: **Stop at C2.** No `exec-plan` before your facilitator has approved the plan.

Steps:

1. **Run `plan` on the PRD directory.**
2. **Check the count.** `plan` decides how many stories there are, and with an MVP the first is the walking skeleton. Expect two to four. More than that, or an `OVERSIZE:` line, means the MVP is too wide: narrow the PRD's MVP boundary, and plan again.
3. **Read one FIS together.** The acceptance scenarios and the proof for each. Every scenario needs a command that proves it: `inspect:` is not runnable proof. For a case with a UI, check that the FIS builds the screens in your wireframes.
4. **In a team, pick the Definer and the Builder** for the first story.

Stop line: the step's Stop text sits here, after the last step.

Verify:

- Two to four stories, and no unanswered `OVERSIZE:` line.
- Every acceptance scenario has a command that proves it.
- For a case with a UI: the FIS builds the screens in your wireframes.
- You can say why the plan has the stories it has, and which recommendation you changed.

### 8 – Build

- Tint: green
- Skills: exec-plan
- Input: The approved plan.
- Output: code · Code and tests · Every story in plan.json done, each with a quoted proof.
- Command: `/andthen:exec-plan docs/specs/<case>/s01-<name>.md` (1. Build the first story alone: it is the walking skeleton, and what it teaches changes the stories after it)
- Command: `/andthen:exec-plan docs/specs/<case>/plan.json` (3. Build the rest)
- Gate: C3 · First story green · The story's row in `plan.json` is `done`, and `verified.summary` quotes a check that ran: the command, the exit status and the result line. "All tests pass" alone does not count. The facilitator runs the command.
- Stop: **Stop at C3.** Build the rest only when your facilitator has approved the first story.

Steps:

1. **Build the first story, alone.** Two runs, not one: the first story is the walking skeleton, and what it teaches changes the stories after it.
   Stop line: the step's Stop text sits here, between the steps.
2. **Reflect.** What did the first story teach that the next FIS does not know? Change or confirm the next FIS. In a team, swap Definer and Builder.
3. **Build the rest.** It runs only the stories still `pending`, one fresh subagent each, then verifies them together. A failed story stops the stories that depend on it, and the report gives the way out.
4. **Go on to step 9 only when every story's row is `done`.** `git log --oneline` shows one commit per story.

Verify:

- The first story's row is `done`, and `verified.summary` quotes the command, the exit status and the result line.
- You changed or confirmed the next FIS after the first story.
- Every story's row in `plan.json` is `done`.
- `git log --oneline` shows one commit per story.

### 9 – Review, ship and merge

- Tint: teal
- Skills: review --fix, ship
- Input: Every story `done`.
- Output: pr · A merged pull request · The MVP's pull request, merged with a merge commit, with the review report and the plan trail kept.
- Command: `/andthen:review --fix docs/specs/<case>/plan.json` (1. Review the whole feature)
- Command: `/andthen:ship docs/specs/<case>/plan.json` (3. Ship. It asks once before the push: answer push, and keep the plan bundle and any design folders)
- Command: `git switch main && git pull` (4. After the merge on GitHub, update your clone)
- Gate: C4 · Review passed · Show the facilitator the report before you ship: the verdict is `PASS` on every lens (or `FAIL` marked `Remediated`, with its findings resolved), and no CRITICAL or HIGH finding is open.
- Gate: R3 · Presentation · Your PR on GitHub, or the gate that stopped you, which is your first task on Day 3.
- Stop: **Stop at C4.** Ship only when your facilitator has seen the report.

Steps:

1. **Review the whole feature.** `review --fix` on `plan.json`.
2. **Commit the review report.** Step 1 made that possible.

   Stop line: the step's Stop text sits here, between the steps.

3. **Ship.** It asks once before the push. Answer **push** and **keep** the plan bundle and any design folders, because in case work the trail is the product, the opposite of the foundation. If a story is not `done`, `ship` names it and asks whether to ship anyway: answer no, and finish it in step 8. Day 2 ends with R3.
4. **Merge after R3.** On GitHub, merge the PR with **Create a merge commit**, not squash, so each story's commit stays in `main`'s history. Then update your clone. Merge before Day 3's feature starts: its `clarify` and the architecture check both work on the merged `main`.

Verify:

- The review report is committed: `PASS` on every lens (or `FAIL` marked `Remediated`), and no CRITICAL or HIGH finding open.
- You answered push and keep at `ship`, and every story was `done`.
- The PR is merged with a merge commit, not squashed.
- Your clone is on an up-to-date `main`.

## The next pull request

Eyebrow: Day 3

Component: numbered white cards (01–05), each with title and text, followed by a note box, like the Setup steps. A card may carry a command in a dark box with a copy button, hidden behind a "Show command" button.

The musts left in `PRODUCT.md`'s Roadmap Themes become the next feature, and it runs the same loop from the merged `main`.

1. **Frame it on `main`.** `clarify` in feature mode, with a one-line description of the feature as the input, so its spec gets its own directory under `docs/specs/`. Then `decide` if its `Next` line says so. Commit and push.
2. **Branch.** A new branch for the feature.
   Command: `git switch -c feat/<feature>`
3. **Wireframes, plan and C2.** Wireframes for new screens (step 6), then `plan` and C2 (step 7).
4. **Build.** `exec-plan` on the first story, C3, then `exec-plan` on the plan for the rest (step 8).
5. **Review, ship and merge.** `review --fix`, C4, `ship`, then merge (step 9).

Note: R4 at midday presents the second plan, what you changed after the first, and the architecture check below. If you finish early, take the next must. Never polish an approved story. The day closes with C5 and R5: see the [labs overview](https://github.com/IT-HUSET/agentic-engineering-2026/blob/main/labs/README.md#2-case-work) and slide 8 of the deck.

## The architecture check

Eyebrow: Before R4

Component: numbered white cards (01–04), each with title, text and an optional command, followed by a note box, like the Day 3 cards.

The ADRs say what you meant to build. After the first pull request, the code says what you built. `describe` maps code that exists, so now it has something to map.

1. **Run `describe` on the merged `main`.** It writes `docs/ARCHITECTURE.md` (how the parts fit, from the code) and `docs/decisions-discovered.md`, the decisions the code makes that no document records. Read both.
   Command: `/andthen:describe`
2. **Does the structure match the ADRs?** A module, a dependency or a data store that no ADR mentions is a decision somebody made without the team.
3. **Which discovered decisions matter?** Its `Next` line is `decide` on `docs/decisions-discovered.md`. Run it for the ones that bind beyond one story or are costly to reverse, and let the rest stand as discovered.
4. **At R4, show one.** One discovered decision and what you did with it: a new ADR, a fix in the next plan, or a deliberate "it stands".

Note: Commit `docs/ARCHITECTURE.md` and any new ADRs before the second plan, so its FIS authors read them.

## Where things live

Component: a table with three columns, File, Written by and What it is.

| File | Written by | What it is |
| - | - | - |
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

Component: a table with two columns, Pitfall and What to do instead.

| Pitfall | What to do instead |
| - | - |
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
| A design system or mockups on Day 2 | Wireframes are enough for the MVP. The rest is X2. |
| "It works, look at the app" | The gates start in the files. The app opens last. |

## Next

Component: a row of buttons. The first switches to the Foundation Lab tab and is filled, the second switches to the Core Loop tab, the third opens the labs overview on GitHub; the second and third are outlined.

- Back to the Foundation Lab → (lab)
- Back to the Core Loop → (loop)
- Read the labs overview on GitHub → (https://github.com/IT-HUSET/agentic-engineering-2026/blob/main/labs/README.md)
