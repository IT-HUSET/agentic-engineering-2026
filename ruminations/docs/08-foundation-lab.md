---
title: Foundation Lab
tab: Foundation Lab
token: lab
order: 8
depends_on: [shared/icons.md]
source: labs/foundation.md
---

# Foundation Lab

Eyebrow: Labs · Part 1

## Run the Core Loop for one feature, once

Component: "Core Loop" in the title is set in the accent colour.

You build one real feature on the course's todo app, shared lists, from a one-line idea to a merged pull request. Every step leaves a file on disk that the next step reads, and ends with a checklist and a sizing check.

Component: under the lead, three facts as small labelled chips, then two link buttons: the first filled, the second outlined.

- Project root: `todo-app/`
- Branch: `feat/shared-lists`
- Feature: shared lists, an owner lets another registered user see one of their lists

Button: Read the full lab on GitHub → (https://github.com/IT-HUSET/agentic-engineering-2026/blob/main/labs/foundation.md)
Button: Open the decks → (https://it-huset.github.io/agentic-engineering-2026/slides/)

## How to work through it

Component: one compact box, condensed from labs/foundation.md. Each `Group:` line starts a row: its label sits in a narrow left column, styled like the Input label on a step card, and its items in the right column. Each item opens with its bold lead-in and shows its text up to the first sentence break past 18 words; a longer rest folds behind "More", as on the step cards. The two commands under the first item are a tight numbered list. No cards, numbers or tip box.

Group: Before you start

- **Project root is `todo-app/`.** Start Claude Code there, from the repository root:
  1. `cd todo-app`
  2. `claude`

  Every path in the lab, such as `docs/specs/...`, is relative to it.

Group: In every step

- **One fresh session per step.** Most steps end with a `Next (fresh session):` line: run `/clear`, then paste it. Each step reads the files the previous one wrote, not the chat. Where the lab's order differs from a `Next` line, the lab's order wins, and the step says so.
- **`<feature-dir>`** is the folder `clarify` prints for your PRD in F2, such as `docs/specs/let-people-share-their-lists/`. Write it down. The copy boxes use that reference folder: if yours differs, replace it when you paste.
- **The recommendation is yours to change.** `clarify`, `decide` and `plan` recommend an answer to each question. One you accept unread is a decision nobody made: in F2, F3 and F4, change or reject at least one, and say why.
- **Ask one follow-up before you `/clear`:** "What in this are you least sure of, and what did you assume?" The answer is gone once the session is.
- **Keep a friction log, from the first step.** One GitHub issue labelled `friction` each time you correct the agent or the workflow gets in your way: where, what happened, what should have, and where the fix belongs. Not a file in the repo, because the working tree ends up in the agent's context. The first command on the F1 card creates the label.

Group: While a run works

- **While a run works.** Change no tracked file and start no second skill session in `todo-app/`: the run commits whole files from disk. Write notes in `.agent_temp/` or on paper, never in the running session. Check back often, because a skill stops for your answers. Each long step says what to do meanwhile.

Group: Ahead or behind

- **Ahead of the room?** Most steps end with an optional Going deeper task. None changes what the next step reads.
- **Joining late or stuck?** `solutions/` in the course repo has a PRD, ADRs, glossary and FIS from one run. For F5, copy `plan.json` together with every FIS.

## The seven steps (F1–F7)

Interactive component: a rail of the seven steps, F1 to F7, with "/clear" between them and each step's output under its pill. Arrow keys move along the rail. Selecting a step shows its card, tinted by the step's Tint, in two columns. The main column: the step number, Skills, Title, Input, a green start rule (3 px, green accent), a light box with the commands whose label has no step number ("Before step 1.", "Any step."), their lead phrase as a small tag, then the Steps as a numbered list. Each step shows its bold lead-in and its text up to the first sentence break past 18 words; a longer rest folds behind "More on this step". Under it, behind a thin tinted left rule, sit the items whose label starts with that step's number, in their order and with the number dropped: a command (label, then the "Show command" button on the same line, then the command box with its copy button), a Prompt as plain text with no copy button, an Example link, or a Text line as a small arrow note. A Stop line sits between the steps where the Steps list has it, as a red rule (3 px) across the list with the stop icon before its text. The side column: the Output box (icon, title, text), the Verify checklist, when the step has a Studio field a lavender "In AndThen Studio · optional" box with the Studio command and its copy button, the text and a link to the Studio tab, the Sizing check, when the step has a Going deeper field a "Going deeper · optional" box in the same style as the Sizing check, and Previous / Next buttons. Under 860 px the columns stack. Each command box starts hidden behind a "Show command" button, as on the Setup tab.

Component: Verify items are checkboxes. Ticks are remembered in this browser only. A progress line above the rail counts the ticks across all steps, with a Reset button. Each pill shows its own count when at least one box is ticked.

Hint under the card: Pick a step on the rail, or use the arrow keys. Tick the checks as you go; they stay in this browser.

### F1 – Orientation and set up

- Tint: rust
- Skills: now-what, init, describe
- Input: A clone of your own repo, created from the course repo, Claude Code signed in, and AndThen installed as in the Setup tab.
- Output: folder · A project AndThen can navigate · A Document Index in CLAUDE.md, the Key Dev Commands document and two .gitignore entries, committed on your branch.
- Command: `gh label create friction --description "A row in the friction log" --color D93F0B` (Before step 1. Open your friction log: create the label once, from anywhere in your clone)
- Command: `gh issue create --label friction --title "Friction: F2 – clarify accepted a vague answer" --body "Should have happened: it asks who 'anyone' is. Fix belongs: not sure yet."` (Any step. Log a row the moment something happens, with your own title and body. Or on github.com: Issues, New issue, Friction)
- Command: `git switch -c feat/shared-lists` (1. Start a branch)
- Command: `uv run pytest` (2. Check the tree is healthy)
- Command: `./run.sh` (2. Start the app in its own terminal; stop it with Ctrl-C)
- Command: `bash run.sh` (2. Or this, if ./run.sh answers Permission denied)
- Prompt: Expand the module docstring (comment) in the file `src/app/utils.py` so it says what each helper is for. (3. Ask Claude Code; a prompt, not a shell command)
- Command: `git diff --stat` (3. See how big the change is)
- Command: `git diff src/app/utils.py` (3. Read the diff)
- Command: `uv run pytest` (3. Re-run the tests)
- Example: 3. Worked example: how to judge the diff → (warmup)
- Command: `git restore src/app/utils.py` (3. Discard the change when you're done)
- Stop: **Stop.** Go on only when `git status --short src/` prints nothing and `uv run pytest` is green: from step 4 on, AndThen reads and writes this tree, so start it from a clean baseline.
- Command: `/andthen:now-what` (4. From todo-app/, let it route the repo, and say yes to init)
- Command: `/andthen:init` (5. now-what will suggest init; or run it yourself)
- Command: `ls docs/KEY_DEVELOPMENT_COMMANDS.md` (5. Check the F1 verify point: CLAUDE.md has a Project Document Index, and its paths are real)
- Example: 5. Worked example: what the Index looks like → (index)
- Example: 7. Worked example: right-sizing shared lists → (dial)
- Command: `git status --short` (8. See what init wrote: only CLAUDE.md, .gitignore and docs/KEY_DEVELOPMENT_COMMANDS.md should show up)
- Command: `git add CLAUDE.md .gitignore docs` (8. Stage by path, never git add -A)
- Command: `git commit -m "Set up AndThen"` (8. Commit the setup)
- Command: `git log --oneline -1` (8. Check the commit: the latest one should be Set up AndThen)
- Command: `git status --short` (8. Check the tree: no M or A lines left, only ?? for local files)
- Studio command: `andthen_studio` (After step 5: start it in a terminal of its own, from todo-app/, and leave it running for the whole lab)
- Studio: Project home shows what the Document Index points at. Expand Project documents and open Key Dev Commands from the sidebar. 0 plans is right for now, and Models stay empty: `describe` wrote no model here.

Steps:

1. **Start a branch.** Everything ends in a pull request, and AndThen commits to the current branch: `git switch -c feat/shared-lists`.
2. **Warm up (A): know the ground.** Run `uv run pytest`. Then start the app in its own terminal with `./run.sh` or `bash run.sh`, open http://localhost:8000 (demo@example.com / demo123) and click around. Lists belong to one owner, and nothing is shared. Stop it with Ctrl-C.
3. **Warm up (B): one change, no skills.** Ask the agent for something tiny and safe, such as expanding the module docstring in `src/app/utils.py` so it says what each helper is for. Read the diff and re-run the tests, then discard it with `git restore src/app/utils.py`.

   Stop line: the step's Stop text sits here, between the steps.

4. **Let `now-what` route a bare repo.** Run `/andthen:now-what` in Claude Code, started in `todo-app/`. It prints the Core Loop and offers `init`: answer yes. Started in the repository root instead? Restart in `todo-app/`, or `init` writes the Index into the root `CLAUDE.md`.
5. **`init`.** It asks nothing here. It adds the Project Document Index and a few short sections to `CLAUDE.md`, keeping what is there, writes the Key Dev Commands document and adds two `.gitignore` entries. Ignore the extra offers in its summary for now, and decline renaming `CLAUDE.md` to `AGENTS.md`: the lab refers to `CLAUDE.md`.
6. **`describe`: read the map of the code.** Don't run it here. Read the prepared output in `docs/` while your facilitator runs it on screen. If `todo-app/docs/` is missing or empty, tell your facilitator before you go on.
7. **Learn to right-size.** Learn the three sizes and the entry test: if you can't list three acceptance criteria, start with `clarify`; otherwise start with `plan`.
8. **Commit the setup.** Stage by path, never `git add -A`: `git add CLAUDE.md .gitignore docs`, then `git commit -m "Set up AndThen"`.

Verify:

- `uv run pytest` passes on a clean tree.
- `CLAUDE.md` has a Project Document Index, and its paths are real.
- `docs/KEY_DEVELOPMENT_COMMANDS.md` lists a test command, and you ran it by hand and it passed.
- `.gitignore` contains `.agent_temp/`.
- You picked one discovered requirement you would confirm and one you would doubt.
- You can state the entry test and the three sizes.
- The `friction` label exists, and you logged a row for this step or can say there was none.

Sizing check: Did the app earn `init` and `describe`? A codebase you will live in for weeks earns both once, up front. A throwaway script earns neither.

Going deeper: Start a fresh session in `todo-app/` and run `/context` before you type anything else. What is loaded already, and which part did `init` add? Then open `docs/decisions-discovered.md` and pick the one discovered decision you would not sign as it stands. Say what evidence you would want first. Write nothing.

### F2 – Clarify

- Tint: red
- Skills: clarify
- Input: One line, "Let people share their lists." Nothing else.
- Output: doc · prd.md · The PRD in your feature folder, plus the Proportionality facts and the amended Non-Goal in docs/PRODUCT.md.
- Text: 2. Write three acceptance criteria by hand, in .agent_temp/f2-my-criteria.md
- Example: 2. Worked example: three acceptance criteria → (criteria)
- Stop: **Stop.** Go on only when your three criteria are in `.agent_temp/f2-my-criteria.md`: once `clarify` starts asking, yours can no longer be written unanchored.
- Command: `/andthen:clarify "let people share their lists"` (3. Run the interview, in a fresh session)
- Command: `/andthen:clarify "let people share their lists. Only the owner can share a list, and a recipient can read it but never change it"` (3. Or, if you are the one in your pair who adds two constraints of your own: for example like this)
- Text: 3. Scope: ask for the whole sharing direction in phases, with view-only sharing as the first slice. Leave how access is modeled for F3
- Text: 3. Asked for stage, scale and technical non-goals: a prototype, a handful of users, one SQLite file, no external services. Asked whether design runs before planning: no
- Command: `ls docs/specs/` (4. Find your <feature-dir>)
- Example: 4. Worked example: where the PRD lands → (prd)
- Text: 5. Check the Non-Goal in docs/PRODUCT.md, ask the agent to correct any other line that still keeps lists private, and to add a Decisions Log row that supersedes the old one
- Studio: Reader: open `prd.md` under Requirements. Jump with the section list to Out of Scope and Open Questions for step 6. Pin a note on a section you doubt: copy your notes as markdown into the comparison, or send them and let `clarify` revise the PRD.

Steps:

1. **Sit with the fuzzy idea.** Resist designing. Who can you share with, what can they do, and when does access end?
2. **Manual: write three acceptance criteria by hand.** Before any skill runs, keep them in `.agent_temp/f2-my-criteria.md`. Push one to an awkward edge: an email with no account, sharing twice, sharing with yourself, revoking. Add one line on what you would leave out.

   Stop line: the step's Stop text sits here, between the steps.

3. **With AndThen: run the interview.** In a fresh session, run `clarify` and let it push back: answer one thing vaguely on purpose and watch it probe. At scope, ask for the whole sharing direction in phases (sharing, invitations, roles, notifications), with view-only sharing between registered users as the first slice, and leave how access is modeled for F3. Answer the reviewer's Notes, but check the code a Note cites first. Pair up: one of you runs the bare line, the other adds two constraints. Change or reject at least one recommendation, and note why.
4. **Read the PRD.** It lands in `docs/specs/<slug>/prd.md`, and that folder is your `<feature-dir>`: write it down. Start with the MVP boundary, Out of Scope and the `If` rules. Before you `/clear`, ask: "What in this PRD are you least sure of, and what did you assume?"
5. **Check the Non-Goal, then finish the job.** In `docs/PRODUCT.md`, the sharing Non-Goal should now be narrowed to what you still reject, or gone. Ask the agent to correct any other line that still says lists are personal only, and to add a Decisions Log row that supersedes the old one instead of rewriting it.
6. **Compare with your hand-written criteria.** What did it ask that you missed, and the other way round? Compare your awkward edge with the PRD's `If …, then the system shall …` rules, and read what Out of Scope parked. Then put your PRD beside your neighbour's: what did the two extra constraints change? Neither PRD is the right one.

Verify:

- You can list three testable acceptance criteria from the PRD, including an `If` rule for an unwanted condition.
- You can say what the first slice will not do: invites, roles, notifications.
- A smallest shippable slice is named: view-only, registered users.
- The awkward edges have an expected behavior, or sit in Open Questions on purpose.
- `docs/PRODUCT.md` has stage, scale and technical non-goals, and no longer says sharing is out.
- You changed or rejected at least one recommendation and can say why, and you can name one thing your neighbour's prompt changed in their PRD.
- You logged a friction row for this step, or can say there was none.

Sizing check: Did shared lists earn a full `clarify`? Yes, one line fans out into a dozen forks. A sentence with no real unknowns goes to `implement-fix`.

Going deeper: More requirements, by hand. Take the next slice after view-only sharing, inviting someone who has no account, and write three acceptance criteria for it in `.agent_temp/f2-next-slice.md`, one of them an unwanted condition. Then find the lines in your PRD's Open Questions that those criteria would force you to close. Do not run `clarify` on it: the PRD stays as it is.

### F3 – Decide

- Tint: cream
- Skills: decide, domain --mode glossary
- Input: The PRD from F2, and the design fork in it: how is "this user may see that list" modeled?
- Output: seal · ADR + glossary · The ADR for the sharing model in docs/adrs/ (a run may write more than one), each with its row in docs/DECISIONS.md, and docs/UBIQUITOUS_LANGUAGE.md.
- Command: `/andthen:decide docs/specs/let-people-share-their-lists` (1. /andthen:decide <feature-dir>: settle the fork, in a fresh session)
- Text: 2. Read the ADRs in docs/adrs/ and their rows in docs/DECISIONS.md, then every PRD line that parked the sharing model, which now names the ADR
- Text: 2. decide closes on a Next line, usually for plan. Don't run it yet: the lab's order wins, so name the terms and commit first
- Stop: **Stop.** Go on only when you can name the ADR's Reversal line and the floor option it turned down: the glossary names what the ADR settled, so a wrong ADR spreads into every term.
- Command: `/andthen:domain --mode glossary shared lists` (3. Name the terms, in a fresh session. It asks nothing and prints no Next line)
- Text: 4. Read the glossary in docs/UBIQUITOUS_LANGUAGE.md, and compare its Avoid column with the words the PRD and the ADR use
- Command: `git status --short -uall` (5. See what F2 and F3 wrote: the PRD, the PRODUCT.md changes, the ADRs, DECISIONS.md, the glossary and CLAUDE.md)
- Command: `git add docs CLAUDE.md` (5. Stage by path; CLAUDE.md sits outside docs/, so name it)
- Command: `git commit -m "Add shared-lists PRD, ADR and glossary"` (5. Commit the design artifacts)
- Command: `git status --short` (5. Check the tree: no M or A lines left, only ?? for local files)
- Studio: Reader: open the ADR under Architecture decisions and find Alternatives Considered in its section list, and the Reversal line under Consequences. Explain a section you can't place. Decisions and Ubiquitous Language are in the sidebar.

Steps:

1. **Settle the fork with `decide`.** Point it at the PRD. Before it researches, it asks you to confirm the decision points, then the options, criteria and weights: change at least one weight or criterion, and note why. To steer it, name the three options: an access grant per list, workspace ownership, an invite link. While it researches, write in `.agent_temp/f3-prediction.md` which option you expect to win, and why. Then accept, refine or go deeper on its recommendation, and record the ADR as `Accepted`.
2. **Read the ADR.** It lands in `docs/adrs/` with a row in `docs/DECISIONS.md`; read the one for the sharing model. Find the Reversal line (one-way or two-way door) and Alternatives Considered, including the floor option. Every PRD line that parked the sharing model should now name the ADR: if one doesn't, tell the session to fix it. Don't run the `plan` its `Next` line suggests yet.

   Stop line: the step's Stop text sits here, between the steps.

3. **Name the terms.** In a fresh session, run the glossary for shared lists. It asks nothing and prints no `Next` line.
4. **Read the glossary.** It lands in `docs/UBIQUITOUS_LANGUAGE.md`. Compare its Avoid column with the words the PRD and the ADR use. A ban you think is wrong: ask the agent to amend the row. A ban that is right: note the term, because F4 checks that the FIS uses the glossary's terms.
5. **Commit the design artifacts.** Run `git status --short -uall` to see every new file. Stage by path, never `git add -A`: `git add docs CLAUDE.md`, because the Index in `CLAUDE.md` gained lines too. Then `git commit -m "Add shared-lists PRD, ADR and glossary"`.

Verify:

- The ADR for the sharing model states one option, with the criteria that decided it.
- Alternatives Considered includes the floor option, and Reversal names the door type.
- `docs/DECISIONS.md` has a row for each ADR.
- Every PRD line that parked the sharing model names the ADR, and reads as before otherwise.
- The glossary has one name per concept, with banned synonyms under Avoid, and you know which words in the PRD and ADR it bans.
- You changed at least one weight or criterion before the research ran, and can say whether it moved the recommendation.
- You logged a friction row for this step, or can say there was none.

Sizing check: Did this fork earn an ADR? For the sharing model, yes. A question only running code can answer goes to `spike` instead.

Going deeper: Two tasks. **Reverse your own ADR**, without a skill: write three lines on what would have to be true about this app for the runner-up option to win, then ask the agent the same question and compare. If neither of you can answer, the decision was not contested. **A second decision:** pick a fork from the PRD's Open Questions that belongs to a later phase, such as how an invitation reaches someone without an account, and run `/andthen:decide "<the fork>"` in a fresh session. Record the ADR as `Proposed`, not `Accepted`. It lands in `docs/adrs/` next to the first. If you already committed in step 5, commit it on its own: `git add docs`, then `git commit -m "Add proposed ADR"`. It must not touch the view-only slice: if it does, you picked a fork from the wrong phase.

### F4 – Plan

- Tint: green
- Skills: plan, visualize
- Input: The PRD, the ADR and the glossary. plan finds them through the Index, so you paste nothing in.
- Output: stack · plan.json + FIS per story · plan.json and one FIS per story beside it, every story pending, plus any PRD amendment committed. A story is a vertical slice: a thin piece of the feature through every layer (data, routes, UI, tests) that you can demo on its own. plan closes on a Next line for exec-plan on story S01's FIS, but you don't run it: F5 runs the whole plan.
- Text: 1. Your facilitator walks through a FIS on screen: the first story of the reference plan, solutions/f4-shared-lists-whole-prd/s01-share-a-list-and-read-it-as-its-recipient.md
- Command: `/andthen:plan docs/specs/let-people-share-their-lists` (2. /andthen:plan <feature-dir>: plan the PRD, in a fresh session. The slowest run of the day: read every question, change at least one recommendation, and don't run exec-plan yet)
- Text: 3. Read plan.json: how many stories, each one's scope and dependsOn, any OVERSIZE: line, and whether S01 is a walking skeleton
- Example: 3. Worked example: what plan wrote → (plan-files)
- Text: 4. Read story S01's FIS, <feature-dir>/s01-<name>.md, against your own answers to the two edge cases from step 1
- Prompt: Which scenario in this plan is weakest proved, and what did you assume about the code? (4. Ask the same session before you /clear. If the answer names a real gap, tell it to amend the FIS now)
- Command: `/andthen:visualize docs/specs/let-people-share-their-lists/plan.json "story dependencies, and which stories could run at the same time"` (5. /andthen:visualize <feature-dir>/plan.json "…": see the plan as a picture, in a fresh session. It writes .agent_temp/visualize/plan.html)
- Command: `git diff` (6. Before F5, don't skip this: did an answer change the PRD or docs/PRODUCT.md, such as which refusal a request gets?)
- Command: `git commit -m "Amend shared-lists PRD from planning" -- docs/specs/let-people-share-their-lists/prd.md docs/PRODUCT.md` (6. If it changed and you agree, commit the PRD, and PRODUCT.md if it changed, by path)
- Command: `git status --short` (6. Check the tree: only plan.json and the FIS files are uncommitted. exec-plan commits them with the stories)
- Studio: Plan board: after step 2, the plan shows its stories as columns with their dependsOn edges, the same plan you read in step 3. Open a story to read its FIS. In F5 the board follows the run story by story.

Steps:

1. **Know what a FIS is before you get one.** Your facilitator walks through the reference plan's first FIS (Feature Implementation Specification) on screen: the contract `exec-plan` builds one story from. Look for Intent and Expected Outcomes, Acceptance Scenarios, What We're NOT Doing, Architecture Decision, and Tasks with a `Verify` line. Then answer two questions for yourself: what happens when the owner shares with an unregistered email, and how would you observe that a recipient can't change the list? Step 4 checks your answers.
2. **Run `plan` on the PRD.** In a fresh session. It is the slowest run of the day and stops for your answers several times. Read every question and change or reject at least one recommendation: an answer you did not read is a requirement you did not choose. Nothing to disagree with? Pick one line under `Assumed:` in its closing reply that you would settle differently, and have the FIS amended. Expect two to four stories; with more than four, tell your facilitator. Don't run `exec-plan` yet. While it works, read the rest of the reference FIS.
3. **Read the plan.** Open `plan.json`: how many stories, each one's `scope`, and the `dependsOn` edges between them? Which stories could run at the same time? An `OVERSIZE:` line means a story is too big for one run; a well-cut plan has none. Is story S01 a walking skeleton, the thinnest end-to-end path the other stories build on?
4. **Read story S01's FIS.** Do its scenarios answer the two questions from step 1 the way you would? Does its Architecture Decision point at your ADR? Before you `/clear`, ask: "Which scenario in this plan is weakest proved, and what did you assume about the code?" If it names a real gap, have the FIS amended.
5. **See it as a picture.** In a fresh session, run `visualize` on `plan.json`. It writes `.agent_temp/visualize/plan.html`, which is never committed. Did you read the parallel stories right in step 3?
6. **Commit any PRD change.** Your answers can amend `prd.md`, and sometimes `docs/PRODUCT.md`. Read `git diff`, and if you agree, commit by path. Leave `plan.json` and the FIS files uncommitted: `exec-plan` commits them with the stories.

Verify:

- Every acceptance scenario is observable and has a proof.
- Each scenario traces to an Expected Outcome.
- What We're NOT Doing is explicit.
- The Architecture Decision matches your ADR, and the FIS uses your glossary's terms.
- Every story is execution-sized: no `OVERSIZE:` is left unanswered, and each story is a vertical slice you could demo, not a layer.
- plan.json has every story pending, and its dependsOn edges match what you read in the FIS files.
- You opened the visualized plan and can point at two stories that could run at the same time, or say why none can.
- You changed or rejected at least one recommendation, or had one `Assumed:` line amended, and can say why.
- You logged a friction row for this step, or can say there was none.

Sizing check: Was a plan the right amount of structure? For view-only sharing, which touches the data model and permissions, yes. For renaming a button, no: that is `implement-fix`. `plan` chose the number of stories, not you: several means the slice was too big for one run.

Going deeper: Pick the story in your plan you would have cut differently. If your plan has one story, use `solutions/f4-shared-lists-whole-prd/` in the course repo instead. Write, in `.agent_temp/f4-my-cut.md`, the two stories you would make of it: one scenario each, and the `dependsOn` edge between them. Is each still a vertical slice you could demo, or did you cut by layer? Change nothing in `<feature-dir>`.

### F5 – Implement

- Tint: teal
- Skills: exec-plan
- Input: plan.json and a FIS per story from F4, with uv run pytest green and nothing else uncommitted: exec-plan commits them story by story.
- Output: code · Code + tests · The feature committed story by story, and every story done in plan.json with a verified summary.
- Command: `pwd` (1. Check where you are: the path should end in todo-app)
- Command: `cd todo-app` (1. If it doesn't, move there from the repository root)
- Text: 2. Read ### Implementation Tasks in story S01's FIS before you run the plan: one task and its Verify line
- Example: 2. Worked example: one task and its Verify line → (task)
- Stop: **Stop.** Go on only when you can say what one task's Verify line proves, and only plan.json and the FIS files are uncommitted: `exec-plan` builds and commits every story in one run.
- Command: `/andthen:exec-plan docs/specs/let-people-share-their-lists/plan.json` (3. /andthen:exec-plan <feature-dir>/plan.json: run every story, in a fresh session. If plan's Next line named one story's FIS, the lab's order wins: run the plan)
- Text: 4. Read ## Implementation Observations at the end of each FIS, <feature-dir>/s01-<name>.md and the others: review fixes, DRIFT lines, NOTICED BUT NOT TOUCHING
- Example: 4. Worked example: what to point out → (observations)
- Command: `./run.sh` (5. The browser check is yours: start the app from todo-app/ and open http://localhost:8000. Stop it with Ctrl-C)
- Text: 5. Or, in the Claude desktop app, ask Claude: start the app here and open it in the browser panel
- Text: 5. Sign in as demo@example.com / demo123. In a private window of your own browser, sign up a second user with an @example.com email
- Text: 5. As the demo user, share a list from its settings (the pencil). Reload the other window, check "Shared with me", then revoke
- Studio: Plan board, left open during step 3: each story moves to done when the run commits it, without a reload. Then open a story for its FIS and the diff of its changes. Read and write notes, but send none while the run is going.

Steps:

1. **Start in `todo-app/`.** `exec-plan` runs from the project root, and the plan path is relative to it. In the fresh session, run `pwd`: if it doesn't end in `todo-app`, run `cd todo-app` from the repository root first.
2. **Read one task the way the agent will.** Open story S01's FIS and read one task and its `Verify` line. You own the intent and the boundaries; the agent owns the code inside them.

   Stop line: the step's Stop text sits here, between the steps.

3. **Run the whole plan.** In a fresh session. If it asks about the branch, stay on `feat/shared-lists`. It runs the stories one at a time in `dependsOn` order, each in a fresh subagent: the tasks in FIS order, each passing its `Verify`, then a fresh reviewer, then one commit per story. It asks nothing more, but permission prompts stop it, so check back. A red gate is work to finish, and the report gives the way out. In the report, read the `Decided without asking:` list: every line is a call you did not make. While it works, write in `.agent_temp/f5-predictions.md` the file you would read most closely and the FIS line you expect it to guess at. When story S01 turns `done`, read its Implementation Observations, then story S02's FIS, and name one line you would change and one you can confirm. Change nothing. Compare your predictions with the report before you `/clear`.
4. **Read what it learned.** `## Implementation Observations`, at the bottom of each FIS, lists the review's fixes, any `#### DRIFT` line where the code knowingly differs from the spec, and `NOTICED BUT NOT TOUCHING` items. For each, decide: accept it, take it to F6, or leave it for later. In F7, `ship` turns the real traps into Learnings.
5. **Check it in a browser yourself.** Green tests are not the same as seeing it work. Start the app from `todo-app/` with `./run.sh`. Sign in as `demo@example.com` / `demo123`, and register a second user in a private window, with an `@example.com` email. As the demo user, share a list from its settings (the pencil). Reload the other window: the list is under "Shared with me", with no change controls. Revoke, reload, and it is gone. Shares you did not make come from the run's visual checks: ignore them.

Verify:

- The report says `Scope: complete` and `Verification: passed`.
- In plan.json, every story is done, and its verified.summary quotes a check that ran: command, exit status, result line.
- You ran one of those commands yourself and got the same result.
- `git log --oneline` shows one story commit per story with `Story-ID:` and `Plan:` trailers, `refactor` commits where a simplify pass changed something and a `chore` commit for each round of discoveries carried forward, and `git status` is clean.
- Each story's `completedTaskIds` in plan.json lists every task in its FIS, and each FIS changed only in its two tail sections, Discovered Requirements and Implementation Observations.
- In the browser, the recipient can read the shared list but not change it, and loses it after a revoke.
- Each story's `Reviewed:` line says a fresh reviewer looked, and you know what it left open.
- You logged a friction row for this step, or can say there was none. A run that stopped, or a check you had to redo by hand, is a row.

Sizing check: Was `exec-plan` on the whole plan the right amount of structure? For a feature across the data model and permissions, yes: a proof loop per task and a fresh context per story. A one-sentence change has no FIS to execute: that is `implement-fix`. Parallel and unattended runs (`--worktree`, `--auto`) are catalog exercise X5. Green tests prove the scenarios `plan` wrote; whether they were the right ones is F6's question.

Going deeper: Could the stories that thicken story S01 have run at the same time? Run `git show --stat` on each story commit and compare the files. Two stories that changed the same file without a `dependsOn` edge between them would have collided under `--worktree`. Write what you find in `.agent_temp/f5-parallel.md`, and whether you would add an edge. Change nothing: F6 reads the plan as it is.

### F6 – Verify and review

- Tint: lav
- Skills: review --fix
- Input: The committed feature, plan.json with every story done, and the FIS files' acceptance scenarios as your own checklist.
- Output: checklist · Review report · Findings sorted into Fix and Note, with the Fix ones applied and committed.
- Text: 1. Verify yourself: how could a viewer send a change without the button? Then find what refuses it, in the routes and in tests/test_sharing.py
- Command: `uv run pytest` (2. Make one change route's check let a viewer through, then run the tests from todo-app/: at least one must fail)
- Example: 2. Worked example: the three moves in the reference run → (falsify)
- Command: `git restore src/app/routes/todos.py` (2. Put the check back with git restore <file>, where <file> is the file you changed. In the reference run:)
- Stop: **Stop.** Go on only when `git status --short src/` prints nothing: the review must read your real check, not the one you changed.
- Command: `/andthen:review --fix docs/specs/let-people-share-their-lists/plan.json` (3. /andthen:review --fix <feature-dir>/plan.json: run the review, in a fresh session from todo-app/. Compare its report with what you found)
- Example: 3. Worked example: what the review left behind → (review-output)
- Text: 4. Decide every Note in the report yourself: fix it, record it as tech debt, or drop it. No "while I'm here" cleanup
- Command: `/clear` (5. Is the run's Next line Next (fresh session): /andthen:review …? Then start a fresh session)
- Command: `/andthen:review --fix docs/specs/let-people-share-their-lists/plan.json` (5. /andthen:review --fix <feature-dir>/plan.json: then run the follow-up review from todo-app/)
- Command: `uv run pytest` (6. No fix round left? Run the tests yourself from todo-app/)
- Text: 7. PASS, or FAIL with a Remediated line and every finding resolved, and a Next line for ship, or for a decide you park? Go to F7. Otherwise read what still blocks it
- Studio: Review report: open it under Review reports. The verdict, the finding index, the coverage matrix to spot-check a scenario, and Remediation Status at the end. A follow-up review shows up as a second report beside the first.

Steps:

1. **Look for a gap yourself:** can a viewer change a view-only list by sending the request directly? Check that the server refuses it, not just a hidden button. Unless your ADR or FIS settled it, one thing is not your bug: a stranger gets 403 on todo routes but 404 on list routes, which predates the feature (`GAP-D08` in `docs/requirements-discovered.md`).
2. **Falsify the test.** Change the server-side check on one change route so that it lets a viewer through, for example the read check instead of the owner check. Don't comment it out: the crash fails tests for the wrong reason. Run `uv run pytest`: a recipient test must fail while the owner's tests pass. Green means the suite is lying. Put the check back with `git restore`, and write what you found in `.agent_temp/f6-hunt.md` before the review starts.

   Stop line: the step's Stop text sits here, between the steps.

3. **Run the review**, and compare its report with what you found. It is the heaviest run for your quota. With `--fix` it applies the Fix findings in one round, commits them and records each outcome under `## Remediation Status`. Its `Next` line, in the skill's output, is usually `ship`. `Next: blocked` means a CRITICAL or HIGH finding is deferred: settle it before F7. A `decide` on the report: don't run it, go on to F7. Your report will not match the reference run. While it works, do F5's Going deeper or read F7's What stays and what goes in the lab.
4. **Decide every Note yourself.** The run ends on one question covering every Note: slow down here. Fix it, record it as tech debt, or drop it. A recommendation to fix something outside this feature is still yours to turn down.
5. **Run the follow-up review, if asked.** Is the `Next` line `Next (fresh session): /andthen:review … --fix`? Then `/clear` and paste it from `todo-app/`: the session that applied a fix is not the one to judge it. No such line? Skip to step 6.
6. **Run `uv run pytest` yourself** from `todo-app/`, after the last fix round. A run before a later fix round no longer counts.
7. **Go on to F7 when the last report says PASS**, or FAIL with a `**Remediated**:` line and every finding resolved, and its `Next` line is for `ship` or for a `decide` you park. Otherwise settle what `## Remediation Status` says still blocks it.

Verify:

- The last report says PASS, or FAIL with a Remediated line and every finding resolved; no CRITICAL or HIGH finding is open; the Next line is for ship, or for a decide you park.
- Every scenario traces to evidence that ran, and you spot-checked one.
- A direct request from a viewer is refused server-side, and a test fails on the refusal if the check is weakened.
- Every Fix is resolved, and every Note is decided by you.
- Any follow-up review the report asked for has run, and `uv run pytest` passes after the last fix round.
- You logged a friction row for this step, or can say there was none. A finding you disagree with is a row.

Sizing check: A full review fits a change to authorization on mutating routes. A one-line copy tweak needs only `review --quick`.

Going deeper: Falsify a second test, once no run is working. Pick another acceptance scenario, find the line of code that makes it true, change it the way you did in step 2 so the behavior is gone, and run `uv run pytest`. Put it back with `git restore <file>`. Red in that scenario's test, not a crash everywhere, means the test protects the behavior. Green is a finding the review did not report: log it as a friction row, with the scenario and the test.

### F7 – Ship and hand off

- Tint: rust
- Skills: ship, handoff
- Input: A reviewed branch: plan.json with every story done, a clean last review, and the Next line it printed, for ship, or for a decide you park (step 2 has the ship command either way). The pull request goes to your own repo.
- Output: pr · Pull request + handoff · A merged pull request, new Learnings, a handoff a fresh session can resume from, and a friction log with two rows routed.
- Command: `git remote -v` (1. From todo-app/: origin should be your own repo, <your-account>/agentic-engineering-2026, because that is where ship pushes and opens the pull request)
- Command: `git status --short` (1. What is uncommitted? Usually nothing: review --fix committed its fixes)
- Command: `git log --oneline main..HEAD` (1. The commits that will leave your machine)
- Command: `git ls-files docs/specs/let-people-share-their-lists` (1. git ls-files <feature-dir>: tracked are prd.md, plan.json and the FIS files. The review report is gitignored)
- Stop: **Stop.** Go on only when step 1 looks right: `ship` commits what is left, then asks once before it pushes and deletes `plan.json` and the FIS files.
- Command: `/clear` (2. Start a fresh session)
- Command: `/andthen:ship docs/specs/let-people-share-their-lists/plan.json` (2. /andthen:ship <feature-dir>/plan.json: paste the Next line from F6's last run, from todo-app/, or type this if that line was a decide you park)
- Text: 3. Does it name open work? Answer no and go back to F6, unless it is a finding F6 parked for a decide. Otherwise read which Learnings it writes and what it only recommends
- Text: 4. Before you say yes, read the PR text: intent, outcomes, proof of each, one-way or two-way door, where to read closely, what stays open, and the Ship summary
- Text: 4. Your own repo as the target? Accept the recommended delete and say yes. Is origin the course repo or a fork of it? Say no: it prints the title, the body and the commands. No remote? Answer keep
- Text: 4. Didn't push? Copy the title and body into .agent_temp/f7-pr.md now: the PR text exists only in this session
- Command: `git ls-files docs/specs/let-people-share-their-lists` (5. git ls-files <feature-dir>: only prd.md is left, with a Shipped line at the top)
- Command: `git log --oneline --stat -3` (5. The Learnings commit and the deletion of plan.json and the FIS files)
- Prompt: Show the Implementation Observations of the deleted FIS files from git history next to the new bullets in docs/LEARNINGS.md. (5. Ask Claude Code; each new bullet should trace to one)
- Stop: **Stop.** Go on only when each new Learnings bullet traces to an observation in a deleted FIS: once the branch is merged and deleted, that history is gone from your clone.
- Text: 6. Merge on github.com: open the pull request, choose Squash and merge, confirm, then Delete branch
- Command: `gh pr merge <PR URL> --squash --delete-branch` (6. Or from here, with the URL ship printed)
- Command: `git switch main` (6. After a merge on github.com, update your clone: you are still on the feature branch)
- Command: `git pull` (6. Bring the squash commit into your main)
- Command: `git branch -D feat/shared-lists` (6. Delete the local branch. -D, because git does not see the squash commit as the same changes)
- Stop: **Stop.** Go on only when `git status -sb` prints `## main...origin/main` and `git branch` no longer lists `feat/shared-lists`: the handoff should describe the merged work. Didn't push, so no merge? Go on.
- Command: `/andthen:handoff "next: start my case on day 2 – labs/case-work.md, step 1"` (7. Hand off, then open the file it writes under .agent_temp/handoff/)
- Command: `/clear` (8. Start a fresh session)
- Prompt: Resume from .agent_temp/handoff/handoff-<UTC-ts>.md (8. Paste the resume line handoff printed, with its timestamp)
- Prompt: What is the state of the shared-lists work and what is the next step? (8. Then ask, without retyping any context)
- Command: `gh issue list --label friction` (9. Read your friction log back)
- Command: `gh issue comment <number> --body "Route: a line in todo-app/CLAUDE.md – run uv run pytest before reporting done."` (9. Route the two rows that cost you most: a comment that names a concrete change, with the row's number)
- Studio: Walkthroughs: before you merge in step 6, produce a walkthrough of the pull request by its number, or of the range `main...feat/shared-lists`. It is an agent run: give it a few minutes. Then go through its focus points and mark each file reviewed. After a `ship` that deleted the bundle, the home page shows 0 plans.

Steps:

1. **Look before you ship.** From `todo-app/`, run `git remote -v`, `git status --short`, `git log --oneline main..HEAD` and `git ls-files <feature-dir>`. `origin` should be your own repo, `<your-account>/agentic-engineering-2026`: that is where `ship` pushes and opens the pull request. The tree should be clean, and the log is what leaves your machine. `plan.json` and the FIS files are tracked; the review report is gitignored.

   Stop line: the step's Stop text sits here, between the steps.

2. **Run `ship` in a fresh session.** Type `/clear` (or open a new session) and paste the `Next (fresh session):` line from F6's last run, from `todo-app/`. If that line was a `decide` you park, type `/andthen:ship <feature-dir>/plan.json` instead.
3. **Read what it does before it asks.** It checks for open work first: a story not done, an open CRITICAL or HIGH finding (deferred ones included), or a load-bearing check the review found failing. If it names any, answer no and go back to F6, unless it is a finding you parked for a `decide`. Then it writes the real traps from the Implementation Observations as `docs/LEARNINGS.md` bullets, commits, and asks once before anything leaves: base branch, commits, title, body, and whether to delete `plan.json` and the FIS files. A yes removes only those: `prd.md`, the ADRs, the glossary, the code and the Learnings stay on `main`. It also offers screenshots, which the lab does not need. In this lab you delete and squash-merge; in the case work you answer keep.
4. **Read the PR text before you say yes.** With the FIS files deleted, the PR carries the intent. Does it lead with what the change is for, the outcomes and the proof of each, the door type, and what stays open? Its test count comes from before F6's fixes: if the text doesn't say so, have a line added. Then answer: your own repo as the target, accept the delete and say yes; `origin` is the course repo or a fork of it, say no; no remote, answer keep. Didn't push? Copy the title and body into `.agent_temp/f7-pr.md` now.
5. **Check what it left.** If you said yes, `git ls-files <feature-dir>` shows only `prd.md`, now with a `> **Shipped**:` line, and the log shows the Learnings commit and the deletion. If you answered keep, the bundle stays with a `shipped` marker. If you said no, nothing is deleted or stamped. Read the new bullets in `docs/LEARNINGS.md`, often just one, and have Claude show the deleted FIS files' observations from git history next to them: each bullet should trace to one.

   Stop line: the step's Stop text sits here, between the steps.

6. **Merge the pull request.** On github.com, choose **Squash and merge**, confirm, and click **Delete branch**: the branch becomes one commit on `main`, and the plan files never reach its history. Then update your clone: `git switch main`, `git pull` and `git branch -D feat/shared-lists`. Merged with `gh … --delete-branch`? Run only `git pull`. Didn't push? Skip this step.

   Stop line: the step's Stop text sits here, between the steps.

7. **Hand off.** Run `handoff` with the next focus. It writes `.agent_temp/handoff/handoff-<UTC-ts>.md`: the next focus, where you are, open questions, the next skill and the artifacts by path. Open it: it should name artifacts by path, not paste them. Secrets are redacted, but the file is not private.
8. **Test the handoff.** Type `/clear`, paste the `Resume from …` line, and ask what the state of the shared-lists work is and what the next step is. The fresh session should answer without you retyping anything; if it can't, fix the handoff, not the prompt. Each question it had to ask you is a friction row, except where your case repo is.
9. **Read your friction log back.** Run `gh issue list --label friction` and pick the two rows that cost you most. For each, decide where the fix belongs, in this order: a test or check, the spec, a skill or hook, a document the rules file points to, and last a line in the rules file. Write it as a comment, concretely. Close a row only when its fix exists.

Verify:

- The PR body states intent, outcomes, proof per outcome, and door type with blast radius, before any per-story detail.
- If you said yes: plan.json and the FIS files are gone from the branch, and prd.md remains with a Shipped line.
- Each new Learnings bullet traces to an Implementation Observation in a FIS in git history.
- If you pushed: the pull request is squash-merged, and your clone is on an up-to-date `main` with the feature branch deleted.
- The handoff names artifacts by path instead of pasting them.
- A fresh session resumed from the handoff alone.
- You can say, for `plan.json`, the FIS files, `prd.md` and the review report, where each is now and why.
- Two friction rows carry a `Route:` comment that names a concrete change.

Sizing check: A plan earns the full close-out. A one-sentence fix runs `implement-fix`, then `ship`. A short task that finishes in one sitting needs no handoff.

Going deeper: Check the outcome, not the code. In a fresh session on `main` after the merge, run `/andthen:review --mode outcome <feature-dir>/prd.md`. The outcome lens reads what was built against the problem the PRD set out to solve. F6's review usually runs this lens too. Does this run report anything that one did not? If it does, ask what changed between the two runs.

## Worked example: judging the warm-up diff

Component: a dialog with the id `warmup`, opened by the Example link on the F1 card. Eyebrow "F1 · Step 3", a Close button, then the content below. The diff is shown as a code block with removed lines and added lines in two colours. The five questions are a numbered list, each with a "Check" line and a "Here" line. Good and Less good sit side by side, and stack on a narrow screen.

Asked to "Expand the module docstring in src/app/utils.py so it says what each helper is for", one agent run returned the diff below. Your agent's answer will differ; the questions stay the same.

```diff
-"""Shared utility functions for templates and routes."""
+"""Shared utility functions for templates and routes.
+
+Due-date checks (is_overdue, is_due_today) and date formatting for display
+and for HTML date inputs (format_date, format_date_input). The route modules
+register them as Jinja template globals.
+"""
```

### Five questions

1. **Did it do what I asked?** Check: compare it with your instruction, word for word. Here: mostly. It names the four public helpers in two groups, but says what they do together rather than what each is for, and leaves out the private `_as_date`.
2. **Is it true?** Check: test every claim against the code. Here: yes. The function names exist (`grep -n "^def" src/app/utils.py`), and the Jinja registration is in three route files.
3. **Did it stay in scope?** Check: `git diff --stat` lists only the files and lines you expected. Here: yes. Only the docstring in one file changed, and no code.
4. **Does it fit its surroundings?** Check: look at the code around it, its style, length and tone. Here: doubtful. Every other docstring in the file is one line, and this one runs to six.
5. **Did anything break?** Check: `uv run pytest`. Here: no, 58 passed.

### Good

- Everything it says is true and checked.
- The change is small and stays in one file.
- No logic changed, and the tests pass.
- It kept the old line instead of overwriting it.

### Less good

- **It repeats the code.** The function names are now in the code and in the docstring. Add a function, and the docstring is wrong unless someone remembers to update it. The request invited that, and the agent did not push back.
- **It skipped a helper without saying so.** `_as_date` is private, which is a fair reason to leave it out, but the instruction said each helper.

What I would have done: asked for one sentence on why the module exists, and left what each helper does to the helpers' own docstrings, which already say it.

The point of the exercise: you own every line, even when the agent wrote it. The five questions come back at full scale in F6, when `review` judges a whole feature.

## Worked example: the Project Document Index

Component: a dialog with the id `index`, opened by the Example link on the F1 card, built like the warm-up example. Eyebrow "F1 · Step 5", a Close button, then the content below. The two Index listings are dark code blocks; in the second, the note saying which skill adds each line is muted. How to read an entry is a short definition list.

After `init`, `todo-app/CLAUDE.md` has a `## Project Document Index` section. Agents read it to find the project's documents, and skills add a line to it each time they create one.

### Right after init

```markdown
## Project Document Index

Documents here are read whole when their trigger matches, so keep them short ...
Create a document that does not exist yet, and its entry here, from
`project-document-templates.md`, or through a subagent ...

- **Key Dev Commands** – `docs/KEY_DEVELOPMENT_COMMANDS.md`: dev, test, build, deploy commands. Read before running verification; update when a command changes.
- **Agent Temp** – `.agent_temp/`: scratch workspace for reviews, research, and QA; never ship from it.
```

The two paragraphs are rules for the agent: read a document only when its trigger matches the task, and create a missing one from AndThen's template, with its line here. Only two entries exist yet, because only those two exist.

### How to read an entry

- **Name**, such as `Key Dev Commands`: what the skills look for, so it never changes.
- **Path**: where the file lives, relative to `todo-app/`.
- **What it holds**: one line on the content.
- **When**: the trigger, such as "Read before running verification". The agent opens the file only then, not all the time.

### How it grows

Each skill appends its line when it creates a document. After F1 to F3 the list looks roughly like this:

```markdown
- **Product** – `docs/PRODUCT.md`: vision, personas, non-goals ...        ← clarify, F2
- **Specs & Plans** – `docs/specs/<version-or-feature>/`: prd.md, plan.json, one FIS per story ...   ← clarify / plan, F2 and F4
- **Decisions** – `docs/DECISIONS.md`: ADR index and Still Current notes ...   ← decide, F3
- **ADRs** – `docs/adrs/`. Read the ADR a decision cites before revisiting it ...   ← decide, F3
- **Ubiquitous Language** – `docs/UBIQUITOUS_LANGUAGE.md`: canonical terms and the synonyms to avoid ...   ← domain --mode glossary, F3
- **Key Dev Commands** – `docs/KEY_DEVELOPMENT_COMMANDS.md`: ...   ← init, F1
- **Agent Temp** – `.agent_temp/`: ...   ← init, F1
```

The wording comes from AndThen's templates; the shortened lines above only show the shape.

### Check it

The F1 check "its paths are real" means every path in the Index exists. Run `ls docs/KEY_DEVELOPMENT_COMMANDS.md` from `todo-app/`. `.agent_temp/` need not exist yet: the first skill that writes there creates it.

## Worked example: right-sizing shared lists

Component: a dialog with the id `dial`, opened by the Example link on the F1 card, built like the other worked examples. Eyebrow "F1 · Step 7", a Close button, then the content below. The three sizes are a three-column table that scrolls sideways on a narrow screen. The entry test sits in a highlighted box. The two questions under "How big is the work?" are a definition list.

There are three sizes, and the entry test tells you where to start. Here is the reasoning for this lab's feature.

### The three sizes

| Work | Path | Structure |
|------|------|-----------|
| A fix you can state in one sentence | `implement-fix` → `ship` | Minimal |
| One real feature | [`clarify` →] `plan` → `exec-plan` → `review --fix` → `ship` | One FIS and a one-story `plan.json` |
| Several features | the same chain, with `plan <dir>` | A FIS per story; independent stories can run in parallel |

The entry test: if you can't list three acceptance criteria, start with `clarify`; otherwise start with `plan`.

### 1. How big is the work?

- **Can you state it as a fix in one sentence?** No. It touches the data model, permissions and the UI.
- **Is it several separate features?** No. It is one thing: sharing a list.
- **Size:** one real feature, the middle size.

### 2. Start with clarify or plan?

Ask yourself: can I list three testable acceptance criteria right now? All you have is one line, "Let people share their lists". Try to write three criteria and you hit open questions at once:

- Who can you share with: only registered users, or any email address?
- What can the recipient do: read, change, or delete?
- What happens when you share twice, or with yourself?
- How and when does sharing end?

Until those are answered, three criteria won't hold. So you start with `clarify`: it interviews you and writes a PRD. Had the answers existed already, say in a tracker item, you would start with `plan`.

### Compare: a one-sentence fix

A bug such as "Creating a todo leaves priority empty instead of low" fits in one sentence, with one clear right answer. That is the smallest size: `implement-fix`, then `ship`, with no spec.

Not sure which size? `/andthen:now-what` applies the entry test for you.

## Worked example: three acceptance criteria

Component: a dialog with the id `criteria`, opened by the Example link on the F2 card, built like the other worked examples. Eyebrow "F2 · Step 2", a Close button, then the content below. The criteria file is a dark code block with a Copy button, so it can be pasted straight into the file.

One way to write them, in `.agent_temp/f2-my-criteria.md`. Yours may differ; the point is to make the decisions on purpose, before any skill runs.

```markdown
# Share a list – my acceptance criteria

1. Share with a registered user
   Given I own the list "Groceries" and bob@example.com has an account
   When I share "Groceries" with bob@example.com
   Then Bob sees "Groceries" among his lists and can read its todos

2. The recipient can only read
   Given Bob can see my shared list "Groceries"
   When Bob tries to add, change or delete a todo in it,
        in the UI or by sending the request directly
   Then the change is refused and the list stays as it was

3. Awkward edge: an email with no account
   Given no account exists for carol@example.com
   When I share "Groceries" with carol@example.com
   Then I see "No user with that email" and nothing is shared

Out of scope: inviting people without an account, edit rights, notifications.
```

### What to notice

- **Each criterion is a decision.** Registered users only, read-only, and a clear answer for an unknown email. Writing them forced those calls.
- **Each one is testable.** Given sets up the state, When is one action, Then is something you can observe.
- **Criterion 2 covers the direct request**, not just a hidden button. F6 comes back to exactly that.
- **Other edges you could pick:** sharing the same list twice, sharing with yourself, revoking access.

Keep the file. In step 5 you compare it with the PRD that `clarify` writes.

## Worked example: where the PRD lands

Component: a dialog with the id `prd`, opened by the Example link on the F2 card, built like the other worked examples. Eyebrow "F2 · Step 4", a Close button, then the content below. The project tree is a dark code block with muted notes; its lines never wrap, and it scrolls sideways on a narrow screen.

`clarify` prints the path when it is done, such as `Wrote docs/specs/let-people-share-their-lists/prd.md`. That folder is your `<feature-dir>`: write it down, because F3 to F7 all take it.

```text
todo-app/
├── CLAUDE.md                          ← the Index gains lines for the new documents
├── docs/
│   ├── KEY_DEVELOPMENT_COMMANDS.md    from init in F1
│   ├── PRODUCT.md                     new: stage, scale, technical non-goals
│   └── specs/
│       └── let-people-share-their-lists/   ← your <feature-dir>
│           └── prd.md                      ← the PRD
├── src/
└── tests/
```

The folder name is chosen by `clarify`, so yours may differ from `let-people-share-their-lists`. Run `ls docs/specs/` from `todo-app/` to see it.

In F4, `plan` writes `plan.json` and one FIS per story (`s01-….md`, `s02-….md`, …) into the same folder. In F7, `ship` deletes those files and keeps `prd.md`: the PRD is the one planning file that outlives the branch.

## Worked example: what plan wrote

Component: a dialog with the id `plan-files`, opened by the Example link on the F4 card, built like the other worked examples. Eyebrow "F4 · Step 3", a Close button, then the content below. The project tree is a dark code block with muted notes, like the F2 tree; its lines never wrap, and it scrolls sideways on a narrow screen.

`plan` writes its files beside `prd.md` in your `<feature-dir>`. It decides how many stories the work needs and writes one FIS per story. The reference run cut this PRD into three:

```text
todo-app/
├── docs/
│   ├── adrs/                               from decide in F3
│   ├── DECISIONS.md                        from decide in F3
│   ├── UBIQUITOUS_LANGUAGE.md              from domain in F3
│   └── specs/
│       └── let-people-share-their-lists/   ← your <feature-dir>
│           ├── prd.md                      the PRD, from F2
│           ├── plan.json                   ← new: the stories and their dependsOn
│           ├── s01-share-a-list-….md       ← new: the FIS for story S01, the walking skeleton
│           ├── s02-refuse-every-recipient-….md   ← new: the FIS for story S02
│           └── s03-refuse-bad-shares-….md  ← new: the FIS for story S03
├── src/
└── tests/
```

Your stories and their names may differ: `plan` picks the cut, and two to four is normal. Open the files, don't run them yet:

- **`plan.json`**: under `stories`, each story's `scope`, and `dependsOn`. In the reference plan S02 and S03 each depend only on S01, so once S01 is done they could run at the same time.
- **Each FIS**: its Intent, its scenarios, and What We're NOT Doing. See where the cuts between the stories fall against your ADR and glossary.
- **`plan`'s output**: any `OVERSIZE:` line, and the `Decided:` and `Assumed:` lists it closes with.

Leave the files where they are, because F5 runs every story from them.

## Worked example: one task and its Verify line

Component: a dialog with the id `task`, opened by the Example link on the F5 card, built like the other worked examples. Eyebrow "F5 · Step 2", a Close button, then the content below. The task is a dark code block with muted notes, like the F2 tree; its lines never wrap, and it scrolls sideways on a narrow screen. The three Verify forms are a bulleted list.

Open story S01's FIS, `<feature-dir>/s01-<name>.md`, and find `### Implementation Tasks` under Implementation Plan. The agent takes the tasks in order and moves on only when a task's Verify passes. Here is TI04 from the S01 of an earlier one-story run:

```text
- **TI04** Every change route refuses a       ← what must be true
  recipient's direct request and leaves
  the list unchanged
  - Depends on TI02.                          ← the order
  - **Verify**: `tests/test_sharing.py#       ← the check
    test_recipient_change_requests_refused`
    – one parametrized case per S11
    request, each asserting its status and
    that the list … match a snapshot taken
    before the request
  - **SATISFIES**: S11                        ← the scenario
```

Read each task in four parts:

- **The task line** says what must be true when the task is done, not how to code it.
- **Depends on** sets the order. TI04 needs the access helpers TI02 adds.
- **Verify** is what the agent runs before it moves on. It opens with a target, then says after the dash what must be true. Here one test sends all nine of S11's requests and compares the list with a snapshot.
- **SATISFIES** traces the task back to its scenarios. Open S11 under Acceptance Scenarios: its Then is what the test asserts.

A Verify target comes in one of three forms. All three appear in S01:

- **Test**: `tests/test_sharing.py#test_duplicate_share_row_is_refused` (TI01) runs that one test, which passes or fails.
- **Command**: `cmd: uv run pytest -x -q` (TI02) runs in your shell, and exit 0 is a pass.
- **Inspection**: `inspect: src/app/static/js/app.js#openEditListDialog` (TI09) runs nothing: someone has to read it. The Final Validation Checklist at the end of the FIS covers it with a manual run.

**Ask of every task: could you run its Verify yourself and see it pass or fail?** A Verify written as plain prose, with no target, is a gap to fix in the FIS before you run it.

## Worked example: what to point out

Component: a dialog with the id `observations`, opened by the Example link on the F5 card, built like the other worked examples. Eyebrow "F5 · Step 4", a Close button, then the content below. The table scrolls sideways on a narrow screen.

An earlier one-story run left these bullets under `## Implementation Observations` at the end of its FIS. Your run writes one such section per story, with bullets of the same kinds:

| In the FIS | What to point out | Then |
|------------|-------------------|------|
| **Review repair (F1, code-defect, fixed)** | All 89 tests were green, yet a fresh reviewer found a real bug: switching quickly between two lists' settings could share the wrong list. The fix is proved only by a browser run, because the project has no JS test runner. | Accept, knowing that this proof is manual. |
| **Blank email · TI10 timing** | Quiet reinterpretations. "Email is required" is a message the PRD never names, and the timing test warms up once although the FIS says it times one GET. Each is a small drift written as a plain bullet. | Accept, or take to F6 if the spec should say it. |
| **Tidies** | Changes no task carries: an unused query removed, a lookup moved behind the access helper, an empty-list hint hidden from recipients. | Find each in the story's commit and check it belongs in the change. |
| **Not run** | The review ran the code lens only. The security lens never ran on a change that is mostly authorization. | Take to F6: the plan-level review runs it. |
| **NOTICED BUT NOT TOUCHING** | Two real problems outside the story: one click can send several requests, and deleting a user would orphan their shares. | Later: Tech Debt, not this branch. |
| **TI09 inspection · Layout** | Checked by hand only. The dialog staying open and where "Shared with me" sits have no automated test. | Accept, and look at them yourself in F6. |

**No `#### DRIFT` section is a claim, not a fact.** The run writes DRIFT only for a divergence it knows about. Here two plain bullets hold small reinterpretations, so read every bullet as "the spec said X, the run did Y".

## Worked example: falsify one check

Component: a dialog with the id `falsify`, opened by the Example link on the F6 card, built like the other worked examples. Eyebrow "F6 · Step 2", a Close button, then the content below. Code and test output are dark code blocks whose lines never wrap; they scroll sideways on a narrow screen.

In the reference run, each change route looks up the list through an owner check. Three moves, all from `todo-app/`:

**1. Change one line.** Open `src/app/routes/todos.py` and find this line in `update_todo`:

```text
list_obj = get_owned_list(db, todo.list_id, user_id)
```

Swap `get_owned_list` for `get_readable_list`, and save. It is already imported at the top of the file, so nothing else changes. `get_owned_list` returns the list only to its owner; `get_readable_list` also returns it to anyone it is shared with. After the swap a viewer passes the check, and the update goes through.

**2. Run the tests:** `uv run pytest`. One test must fail:

```text
FAILED tests/test_sharing.py::test_recipient_change_requests_refused[update todo]
1 failed, 88 passed
```

Save the file first: unsaved, the tests run the old code and stay green, which looks like a lying suite but isn't.

**3. Put the check back:** `git restore src/app/routes/todos.py`. Then `git status --short src/` prints nothing.

Your run may name or place the check differently. Look for where a change route – update, toggle or delete – fetches the list and refuses anyone who doesn't own it. Or ask Claude: "Which line in the update route refuses a viewer? Show me, don't change it."

**Why not just comment the check out?** The route would crash, and a crash fails tests whether or not they check the right thing. A check that lets a viewer through keeps the code running, so only a test that asserts the refusal goes red.

## Worked example: what the review left behind

Component: a dialog with the id `review-output`, opened by the Example link on the F6 card, built like the other worked examples. Eyebrow "F6 · Step 3", a Close button, then the content below. The run's closing lines are a dark code block whose lines never wrap; it and the table scroll sideways on a narrow screen.

In the reference run, `review --fix` found five things: one HIGH (an owner could inject CSS into a recipient's page through the list colour) and four LOW. It closed like this:

```text
Report: docs/specs/let-people-share-their-lists/let-people-share-their-lists-andthen-mixed-review-claude-2026-11-05.md
Report annotation: written (## Remediation Status)
Tech-debt entries written: 0 entries
Next (fresh session): /andthen:review docs/specs/let-people-share-their-lists/plan.json --fix
```

Each line points at something the run left behind:

| Where | What the reference run left | Then |
|-------|-----------------------------|------|
| **The report**, beside `plan.json` | The verdict first, `Overall readiness: Needs Fixes`, one label per lens (code, gap, security, outcome), a Coverage Matrix, and each finding routed Fix or Note. Gitignored, so it stays on your machine. | Compare the findings with what you found in steps 1–2. |
| **Your branch** | The two Fix findings applied: a colour check in `src/app/routes/todo_lists.py`, and tests in `tests/test_sharing.py` that failed before the check. `uv run pytest` passed with 102 tests. The reference run, on AndThen 1.0, left them uncommitted; from 1.1, `review --fix` commits the verified change by path. | Read the fix commit with `git show`. |
| **`## Remediation Status`**, the report's last section | One line per finding: the two Fix findings RESOLVED with evidence, the three Notes SURFACED and untouched. The header gains a `**Remediated**:` line. | Decide each SURFACED Note in step 4. |
| **`docs/TECH-DEBT-BACKLOG.md`** | Nothing yet: the review defers nothing on its own. Deferring the three Notes afterwards wrote three Low entries, each with its blocker and the report as source, and added a `Tech Debt` row to the Project Document Index. | Only what you approve is written. |
| **The `Next` line** | A follow-up review, because the run fixed a HIGH finding, and the session that applied a fix is not the one to judge it. | Run it in a fresh session before `ship`. |

**The verdict is the one before the fixes.** The verdict line records what the reviewer found: Needs Fixes in the reference run, FAIL from AndThen 1.1. The `**Remediated**:` line says fixes came after it, and only the follow-up review gives a new verdict.

## What's next

Component: a closing line, a short paragraph on where an issue tracker fits, then a row of buttons. The first is filled, the others are outlined.

You have run the whole Core Loop once. The case work runs the same loop on a real case, with a gate at each artifact.

**Where an issue tracker fits.** You ran the loop without a tracker, and that works. When your team has one, it connects at three points: a tracker item can be the starting point (give `clarify` or `plan` the issue URL instead of a sentence), `tracker publish` projects a PRD and its plan into a parent issue and one child issue per story (X4), and `tracker triage` labels incoming items and routes each one toward implementation or a human decision (X8). The files stay the source of truth, and the tracker is a view of them.

- On to the case work → (case)
- Back to the Core Loop → (loop)
- Read the labs overview on GitHub → (https://github.com/IT-HUSET/agentic-engineering-2026/blob/main/labs/README.md)
