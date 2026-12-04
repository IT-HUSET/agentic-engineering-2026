# Foundation – the loop for one feature, once

> **The loop:** `[clarify →] plan → exec-plan → review --fix → ship`, with design between `clarify` and `plan` when the work earns it.
> **You'll produce:** one real feature on `todo-app/` (shared lists), from a one-line idea to a merged pull request, with every step's artifact on disk and checked.

This is Day 1's foundation: the whole loop for **one feature, once**, on the lab app, so that in the case work your attention goes to judgment, not commands. Each step takes the previous step's artifact as **input**, produces one **output**, and ends with a **verify** checklist and a **sizing check**: *was that the right amount of structure?*

The worked feature is **shared lists**: an owner lets another registered user see one of their lists. The idea is deliberately fuzzy, which is the point.

| Step | Skills | Output | Deck |
|------|--------|--------|------|
| [F1 – Orientation and set up](#f1--orientation-and-set-up) | `now-what`, `init`, `describe` | A project AndThen can navigate | [en](https://it-huset.github.io/agentic-engineering-2026/slides/decks/f1-orient-setup.html) · [sv](https://it-huset.github.io/agentic-engineering-2026/slides/sv/decks/f1-orient-setup.html) |
| [F2 – Clarify](#f2--clarify) | `clarify` | `prd.md` | [en](https://it-huset.github.io/agentic-engineering-2026/slides/decks/f2-clarify.html) · [sv](https://it-huset.github.io/agentic-engineering-2026/slides/sv/decks/f2-clarify.html) |
| [F3 – Decide](#f3--decide) | `decide`, `domain --mode glossary` | An ADR and a glossary | [en](https://it-huset.github.io/agentic-engineering-2026/slides/decks/f3-decide.html) · [sv](https://it-huset.github.io/agentic-engineering-2026/slides/sv/decks/f3-decide.html) |
| [F4 – Plan](#f4--plan) | `plan`, `visualize` | `plan.json` and a FIS per story | [en](https://it-huset.github.io/agentic-engineering-2026/slides/decks/f4-plan.html) · [sv](https://it-huset.github.io/agentic-engineering-2026/slides/sv/decks/f4-plan.html) |
| [F5 – Implement](#f5--implement) | `exec-plan <plan.json>` | Committed code, proven, story by story | [en](https://it-huset.github.io/agentic-engineering-2026/slides/decks/f5-implement.html) · [sv](https://it-huset.github.io/agentic-engineering-2026/slides/sv/decks/f5-implement.html) |
| [F6 – Verify and review](#f6--verify-and-review) | `review --fix` | A review report, findings fixed | [en](https://it-huset.github.io/agentic-engineering-2026/slides/decks/f6-verify-review.html) · [sv](https://it-huset.github.io/agentic-engineering-2026/slides/sv/decks/f6-verify-review.html) |
| [F7 – Ship and hand off](#f7--ship-and-hand-off) | `ship`, `handoff` | A merged pull request and a handoff | [en](https://it-huset.github.io/agentic-engineering-2026/slides/decks/f7-ship-handoff.html) · [sv](https://it-huset.github.io/agentic-engineering-2026/slides/sv/decks/f7-ship-handoff.html) |

## How to work through it

- **Project root is `todo-app/`.** Start Claude Code there, from the repository root:

  1. `cd todo-app`
  2. `claude`

  Every path below, such as `docs/specs/...`, is relative to it.
- **One fresh session per step.** Most steps end with a `Next (fresh session):` line holding the full command: run `/clear`, then paste it. Each step reads the files the previous one wrote, not the chat. `init` and F3's glossary run print none. **Where this lab's order differs from a `Next` line, the lab's order wins**, and the step says so.
- **`<feature-dir>`** is the directory `clarify` prints for your PRD in F2 (it looks like `docs/specs/<something>/`). For example, if it prints `Wrote docs/specs/let-people-share-their-lists/prd.md`, your `<feature-dir>` is `docs/specs/let-people-share-their-lists/`. Write it down. Later steps use it.
- **The recommendation is yours to change.** `clarify`, `decide` and `plan` interview you, each question with a recommended answer. A recommendation you accept unread is a decision nobody made. In F2, F3 and F4 you change or reject at least one, and say why.
- **Ask one follow-up before you `/clear`.** When a skill has written its artifact, ask: *"What in this are you least sure of, and what did you assume?"* The answer is gone once the session is.
- **Keep a friction log, from the first step.** One row each time you correct the agent or the workflow gets in your way. See [Open your friction log](#open-your-friction-log) below.
- **While a run works.** The long runs (`decide`'s research, `plan`, `exec-plan`, `review --fix`) leave you minutes with nothing to answer, and each of those steps says what to do meanwhile. Three rules hold throughout:
  - Change no tracked file and start no second skill session in `todo-app/`. The run commits files whole from disk, so a stray edit lands in its commit or keeps the file out of it.
  - Write notes in `.agent_temp/` (gitignored) or on paper, never in the running session: what you type there reaches the agent.
  - Check back between your own tasks. A skill stops for your answers and waits until you give them.

  A friction row you owe from earlier in the step is also good work for the wait.
- **Ahead of the room?** Most steps end with a **Going deeper** task. It is optional, and none of them changes what the next step reads. F4 and F5 also give you reading for a run's wait.
- **Joining late or stuck?** [`solutions/`](../solutions/README.md) has what one run produced in each step (PRD, ADRs, glossary, FIS, review, PR), with the commands to copy in what you are missing. Do not copy them over your own. For F5, copy `plan.json` and every FIS together: `exec-plan` needs a FIS whose header points at a `plan.json` that holds its story.
- **Describe symptoms, not fixes**, when something is off ("the scenarios don't cover a non-registered email"). Better input gives better output.

The *Agentic Engineering Playbook* has a guide behind each step if you want the background: *Write and split the task* (F1, F2, F4, F5, F7), *Architecture and context* (F1, F3), *Review and checks* (F5, F6) and *Learn from errors* (F7). Your facilitator has the link.

### Open your friction log

Do this once, before F1. The log is **GitHub issues in your own repo**, one issue per row, labelled `friction`. It is not a file in the repo, on purpose: anything in the working tree ends up in the agent's context, and a raw log reads like instructions.

1. Create the label, from anywhere in your clone:
   ```bash
   gh label create friction --description "A row in the friction log" --color D93F0B
   ```
2. Log a row the moment something happens. One command:
   ```bash
   gh issue create --label friction --title "Friction: F2 – clarify accepted a vague answer" --body "Should have happened: it asks who 'anyone' is. Fix belongs: not sure yet."
   ```
   Or on github.com: **Issues → New issue → Friction**, which gives you the same fields to fill in.

A row says where it happened, what happened, what should have happened, and your guess at where the fix belongs: a test, the spec, a skill or hook, a document, or a line in the rules file. Every step's Verify asks for a row, or for you to say there was none. In F7 you read the rows back and route two of them. Your clone has no GitHub repo of your own behind it? Keep the rows in a text file **outside** the repo instead.

---

## F1 – Orientation and set up

**Skills:** `now-what`, `init`, `describe`. You also meet **right-sizing**.

### Input

- A clone of your own repo created from this one (see the [README](../README.md#get-started)), Claude Code authenticated, AndThen installed as in the [README](../README.md#get-started).
- The prep session (live or recorded).
- **Check the install.** Open a terminal in `todo-app/`. In Claude Code run `/plugin` and confirm `andthen` is installed. If `/andthen:` commands are unknown, restart Claude Code.

### Steps

1. **Start a branch.** Everything ends in a pull request, and AndThen commits to the current branch.
   ```bash
   git switch -c feat/shared-lists
   ```
2. **Warm up (A): know the ground.** The first move in any agentic session is to check the tree is healthy.
   ```bash
   uv run pytest
   ./run.sh        # runs in the foreground
   ```
   Run `./run.sh` in its own terminal (`bash run.sh` if it answers *Permission denied*), open http://localhost:8000 (`demo@example.com` / `demo123`) and click around: lists belong to one owner, and nothing is shared. Stop it with Ctrl-C.
3. **Warm up (B): one change, no skills.** Ask the agent for something tiny and safe, for example: *"Expand the module docstring in `src/app/utils.py` so it says what each helper is for."* Read the diff and re-run the tests. Say out loud what it got right and what you would have done differently. You own every line. When you've formed a view, discard the change: `git restore src/app/utils.py`.
4. **Let `now-what` route a bare repo.** In Claude Code, started in `todo-app/`, run:
   ```text
   /andthen:now-what
   ```
   It inspects the project, prints the chain `clarify (optional) → plan → exec-plan → review --fix → ship`, and offers `init` because the project has no Project Document Index yet. Answer yes. (Started in the repo root instead, Claude Code loads the root `CLAUDE.md`, and `init` writes the Index there: restart in `todo-app/`.)
5. **`init`.** It asks nothing in an existing repository. It adds the **Project Document Index** and a few short sections to `todo-app/CLAUDE.md`, keeping what is there, writes a `Key Dev Commands` document with the project's test commands, and adds two `.gitignore` entries (`.agent_temp/` and review reports). `docs/PRODUCT.md` and `docs/ARCHITECTURE.md` get Index entries; the two discovered files do not. Its closing summary offers extras one line each (role agents, critical rules, more documents, a testing strategy, visual validation). **Ignore them for now**: an ignored offer writes nothing, and the catalog exercises pick them up when a case needs them. If one is to rename `CLAUDE.md` to `AGENTS.md`, decline it: this lab refers to `CLAUDE.md`.
6. **`describe`: read the map of the code.** `describe` maps an existing codebase into `docs/ARCHITECTURE.md`, `docs/requirements-discovered.md` and `docs/decisions-discovered.md` (a full run also writes Key Dev Commands and a Conventions section, left out here so that `init` writes Key Dev Commands). Its parallel subagents make it too heavy for the whole room at once, so **do not run it here**: a prepared run's output is committed in `todo-app/docs/`, and your facilitator re-runs it on screen. Your case starts from an empty repo, so there you skip it. If `todo-app/docs/` is missing or empty, tell your facilitator.
7. **Learn to right-size.** Your facilitator introduces it. This is the whole course in one table:

   | Work | Path | Structure |
   |------|------|-----------|
   | A fix you can state in one sentence | `implement-fix "<request>"` → `ship` | Minimal. Unknown cause or broken build: `triage` first |
   | One real feature | [`clarify` →] `plan` → `exec-plan <FIS>` → `review --fix` → `ship` | One story: one FIS, a one-story `plan.json` |
   | Several features | [`clarify` →] `plan <dir>` → `exec-plan <FIS>` per story → `review --fix` → `ship` | Several stories, a FIS each. `plan` prints the first ready story's command and each story's report names the next. `exec-plan <dir>` runs every story in one sweep, the form for `--auto` and `--worktree` runs, and `--worktree` runs independent stories in parallel |

   The entry test: **if you can't list three acceptance criteria, start with `clarify`; otherwise start with `plan`.** `now-what` applies it for you. `--worktree` and `--auto` are switches, not sizes.

   **Proportionality** sizes the details within a size. `clarify`, `decide`, `plan` and the design skills size what they propose against three facts in `docs/PRODUCT.md`: the project's stage, its scale, and its standing technical non-goals. The first of them you run asks once if the facts are missing, and records your answers.
8. **Commit the setup.** AndThen builds on a tree you can read at a glance, so commit what `init` wrote. Stage by path, never `git add -A`:
   ```bash
   git status --short
   git add CLAUDE.md .gitignore docs
   git commit -m "Set up AndThen"
   ```
   The status should list only the files `init` wrote (`CLAUDE.md`, `.gitignore`, `docs/KEY_DEVELOPMENT_COMMANDS.md`). If something else shows up, find out why before you commit.
### Output

A project AndThen can navigate: a Document Index in `todo-app/CLAUDE.md`, `docs/KEY_DEVELOPMENT_COMMANDS.md`, the `.gitignore` entries, and the committed `describe` output in `docs/`. You are on branch `feat/shared-lists`, with the setup files committed and a clean tree.

### Verify

- [ ] `uv run pytest` passes on a clean tree. Not a formality: a green suite is what lets you trust an agent's changes later.
- [ ] `CLAUDE.md` in `todo-app/` has a `## Project Document Index` section, and every path in it leads to a file or folder that exists (`.agent_temp/` appears with the first run that writes there).
- [ ] `docs/KEY_DEVELOPMENT_COMMANDS.md` lists a test command, and you ran that exact command by hand and it passed.
- [ ] `.gitignore` contains `.agent_temp/`.
- [ ] In the committed `docs/requirements-discovered.md`, find one discovered requirement. Read its evidence and confidence. It is headed *Discovered – requires validation by team*: it is the code's story about itself, not yet a fact. Name one you would confirm and one you would doubt.
- [ ] You can state the entry test and the three sizes.
- [ ] The `friction` label exists, and you logged a row for this step or can say there was none.

### Sizing check

*Did the app earn `init` and `describe`?* A throwaway script earns neither. A codebase you will live in for weeks, or one you inherited, earns both once, up front. The one-line docstring change in step 3 was the smallest size: no spec, just verify. `implement-fix` is the AndThen version of it.

### Going deeper

Start a fresh session in `todo-app/` and run `/context` before you type anything else. What is loaded already, and which part did `init` add? Then open `docs/decisions-discovered.md` and pick the one discovered decision you would not sign as it stands. Say what evidence you would want first. Write nothing.

---

## F2 – Clarify

**Skill:** `clarify`.

### Input

One line: **"Let people share their lists."** Nothing else: `clarify` is the front of the loop. `todo-app/docs/PRODUCT.md` has a Non-Goal saying sharing is out. `clarify` will surface it, and contradicting it is your call, made explicitly. If the file is missing, tell your facilitator.

### Steps

1. **Sit with the fuzzy idea.** Resist designing. Notice how many decisions that one line leaves open: who can you share with, what can they do, when does access end?
2. **Manual: write three acceptance criteria by hand.** Before running any skill, write three acceptance criteria for "share a list", in Given/When/Then form or plain sentences. Push one to an awkward edge: sharing with an email that has no account, sharing twice, sharing with yourself, revoking. Add one line on what you would leave **out**. Keep it in `.agent_temp/f2-my-criteria.md`.

   Writing them forces the product decisions you would otherwise make by accident in code.
3. **With AndThen: run the interview.** In a fresh session:
   ```text
   /andthen:clarify "let people share their lists"
   ```
   What to expect:
   - It states the scope (a feature, so a PRD) and where the file will land.
   - If `docs/PRODUCT.md` lacks Proportionality facts, it asks for stage, scale and standing technical non-goals in one question. For the lab app: a prototype, a handful of users, one SQLite file, no external services.
   - It interviews you in rounds, each question with a recommendation first, and waits for real answers.
   - **Scope:** it recommends the smallest MVP. Ask instead for the whole sharing direction (sharing, invitations, roles, notifications) in phases, with view-only sharing between registered users as the first slice and the MVP boundary: naming the later phases makes that boundary a written decision, which later steps read. Leave **how access is modeled** open for `decide` in F3.
   - It plays the settled picture back for you to confirm. Asked whether design runs before planning, answer no: wireframes are catalog exercise X2.
   - A fresh reviewer usually puts Notes to you, some blocking. Answer them, but check the code a Note cites before you accept its premise.

   **Let it do its job.** Answer the question asked and let it push back: dictating every answer up front skips discovery. Answer one thing vaguely on purpose ("anyone should be able to share") and watch it probe.

   **Your input is half the result.** Pair up. One of you runs the bare line above; the other adds two constraints of their own, for example:
   ```text
   /andthen:clarify "let people share their lists. Only the owner can share a list, and a recipient can read it but never change it"
   ```
   You compare the two PRDs in step 6. Whichever line you ran, **change or reject at least one recommendation**, and note which and why.
4. **Read the PRD.** It prints the path, `docs/specs/<slug>/prd.md`: that directory is your `<feature-dir>`. The PRD outlives the branch and every story is cut from it, so read it carefully, starting with the MVP boundary, **Out of Scope** and the `If` rules. Before you `/clear`, ask: *"What in this PRD are you least sure of, and what did you assume?"* Does any answer belong in Open Questions?
5. **Check the Non-Goal, then finish the job.** `clarify` curates `docs/PRODUCT.md`'s Non-Goals, so the sharing bullet should now be narrowed to what you still reject, or gone. Does that match what you decided? Ask the agent to correct any other line that still says lists are personal only (*Vision*, *Product Principles*, *Value Propositions*, *Roadmap Themes*). For the *Decisions Log*, ask for a new row that reverses the old one and marks it superseded: a log row is history, so it is not rewritten. `decide` and `plan` read this file next and would flag a contradiction.
6. **Compare with your hand-written criteria.** What did it ask that you missed, and the other way round? The PRD writes each acceptance criterion as a rule (`While <precondition>, when <trigger>, the system shall <response>`), plus an `If <unwanted condition>, then the system shall <response>` rule per unwanted condition: compare your awkward edge with those. What did **Out of Scope** park so the first slice stays small?

   Then put your PRD beside your neighbour's. Which questions did the two constraints make `clarify` skip, and which requirements differ? Neither PRD is the right one: the difference is what your prompt decided.

### Output

`<feature-dir>/prd.md`, and Proportionality facts and the amended Non-Goal in `docs/PRODUCT.md`. The skill closes on one `Next (fresh session):` line: `decide` when the PRD leaves a design fork open, as the sharing model is, otherwise `plan`. If you get `plan`, go to F3 anyway: the lab needs the ADR.

### Verify

- [ ] You can list at least three concrete, testable acceptance criteria from the PRD, including an `If` rule for an unwanted condition. If you can't, discovery isn't done: go another round.
- [ ] Scope boundaries are explicit. You can say out loud what the first slice will **not** do (invites, roles, notifications).
- [ ] A smallest shippable slice is named (view-only, registered users).
- [ ] The awkward edges (non-user, duplicate, self-share, revoke) have stated expected behavior, or sit in Open Questions on purpose.
- [ ] `docs/PRODUCT.md` has a Proportionality section with stage, scale and technical non-goals, and no longer says sharing is out.
- [ ] The PRD is **decision-ready**: someone could design and plan from it without guessing.
- [ ] You changed or rejected at least one recommendation and can say why, and you can name one thing your neighbour's prompt changed in their PRD.
- [ ] You logged a friction row for this step, or can say there was none.

### Sizing check

*Did "shared lists" earn a full `clarify` conversation?* Yes. A one-line idea that fans out into a dozen scope and edge-case forks is what discovery is for. For a sentence with no real unknowns ("rename the *Done* button to *Complete*"), no: that is `implement-fix`, where the requirement is the sentence. If your clarification is trying to pin down all of collaboration at once (invites, roles, assignment, notifications), that is a product, not a feature. Name the first slice and defer the rest.

### Going deeper

More requirements, by hand. Take the next slice after view-only sharing (inviting someone who has no account) and write three acceptance criteria for it in `.agent_temp/f2-next-slice.md`, one of them an unwanted condition. Then find the lines in your PRD's Open Questions that those criteria would force you to close. Do not run `clarify` on it: the PRD stays as it is.

---

## F3 – Decide

**Skills:** `decide`, then `domain --mode glossary`. You apply what the Day 1 talk on working as an architect covered. This step does not re-teach it.

### Input

`<feature-dir>/prd.md` from F2. Open its *Decisions Log*, *Constraints & Assumptions* and *Open Questions*. The design fork to find: **how is "this user may see that list" modeled?** Three real options: an access grant per list, ownership at a workspace level, or an invite link. `decide` may list an option that your PRD's Out of Scope or `docs/PRODUCT.md`'s Non-Goals rule out as rejected, without scoring it.

### Steps

1. **Settle the fork with `decide`.** In a fresh session, point it at the PRD:
   ```text
   /andthen:decide <feature-dir>
   ```
   What to expect:
   - It lists the decision points and sorts each: settled by the code or an ADR (cited, not asked), a requirement (back to the PRD via `clarify`), binding beyond one story or costly to reverse (decided now), or local to one story (left to `plan`). Confirm the sorting; you can add, drop or move a point.
   - A decision where no option stands out is **contested** and gets a weighted trade-off. It proposes options, criteria and weights for you to confirm **before** researching. That gate is the point: **change at least one weight or criterion** to what matters for this app, and note why. It compares five options unless you name a count, so say: *"compare three options: an access grant per list, workspace ownership, an invite link"*. Every set includes the floor option: the smallest that still meets the criteria, usually do nothing or extend what exists.
   - After the research, which runs in subagents, it recommends one option: accept, refine or go deeper. While it researches, write in `.agent_temp/f3-prediction.md` which option you expect to win and which criterion decides it. If your host draws an interactive visual of the weighted scores, try your weights and see whether the winner changes; a weight you keep counts as a refine.
   - Each decision is a **one-way or two-way door**: costly or cheap to reverse. A close call on a two-way door skips the analysis.
   - For a one-way door, a fresh `oracle` subagent gives one read-only second opinion before the playback. An objection the decision is kept over is named, with the reason, and lands in the ADR's *Consequences*.
   - It plays the settled set back and asks whether the ADRs go in as `Accepted` or `Proposed`. You just decided: `Accepted`.
2. **Read the ADR.** It lands in `docs/adrs/` (`ADR-001…`), registered in `docs/DECISIONS.md`; read the one for the sharing model. Find the **Reversal** line (which door, and what reversing takes) and **Alternatives Considered** (the rejected options, the floor option included). Then open the PRD: every line that parked the sharing model should now name the ADR, its own text intact. If a line still calls the model open, tell the session to point it at the ADR, because `plan` reads the PRD next.

   `decide` closes on a `Next` line, usually for `plan`. Don't run it yet: the lab's order wins, so name the terms (step 3) and commit (step 5) first.
3. **Name the terms.** In a fresh session:
   ```text
   /andthen:domain --mode glossary shared lists
   ```
   It reads the code, the PRD and your ADR, pulls out the domain terms (list, owner, recipient or member, share, invitation), clusters synonyms under one canonical term, and flags a word that means two things. It asks nothing, prints no `Next` line, and merges into an existing glossary rather than overwriting it. A new glossary also gets an Index entry in `CLAUDE.md`.
4. **Read the glossary.** It lands in `docs/UBIQUITOUS_LANGUAGE.md`. Its **Avoid** column bans the synonyms ("collaborator", "guest") that would drift into the spec. Compare it with the words the PRD and ADR use. For each clash: a wrong ban, ask the agent to amend the row; a right one, note the term, because F4's Verify checks that the FIS uses the glossary's terms.
5. **Commit the design artifacts.** `plan` and `exec-plan` start from a readable tree. Stage by path, never `git add -A`:
   ```bash
   git status --short -uall
   git add docs CLAUDE.md
   git commit -m "Add shared-lists PRD, ADR and glossary"
   ```
   The status should list the PRD, the F2 changes to `docs/PRODUCT.md`, the ADRs, `docs/DECISIONS.md`, `docs/UBIQUITOUS_LANGUAGE.md`, any `docs/research/` trade-off files, and `CLAUDE.md` with its new Index entries.

### Output

The ADR for the sharing model in `docs/adrs/` (a run may write more than one), each with its row in `docs/DECISIONS.md`, and `docs/UBIQUITOUS_LANGUAGE.md`.

### Verify

- [ ] The decision in the ADR for the sharing model (a run may write more than one) is one option, stated plainly, with a reason that names the criteria that decided it.
- [ ] **Alternatives Considered** includes the rejected options and the floor option, and the **Reversal** line says one-way or two-way and what reversing takes.
- [ ] `docs/DECISIONS.md` has a row for each ADR, with the status you chose.
- [ ] Every PRD line that parked the sharing model names the ADR that settles it, and still reads as it did otherwise.
- [ ] Glossary terms are canonical: one name per concept, banned synonyms in **Avoid**, no mechanism or rationale smuggled into a cell.
- [ ] Both are ready for the next step: the FIS can cite the ADR and use the glossary's terms, and you know which words in the PRD and ADR the glossary bans.
- [ ] You changed at least one weight or criterion before the research ran, and can say whether it moved the recommendation.
- [ ] You logged a friction row for this step, or can say there was none.

### Sizing check

*Did this fork earn an ADR and a glossary?* For the sharing model, yes: a real fork with different long-term consequences, and new words the spec must use consistently. For renaming a button, no: no fork, no new vocabulary, straight to `implement-fix` or `plan`. Two ways to go the other direction: a question only running code can answer goes to `spike` (X1), and a tangle of subdomains and unclear boundaries across many features wants a Domain Map (X3), not one ADR.

### Going deeper

Two tasks, the first without a skill.

1. **Reverse your own ADR.** Write three lines: what would have to be true about this app for the runner-up option to win? Then ask the agent the same question and compare. If neither of you can answer, the decision was not contested.
2. **A second decision.** Pick a fork from the PRD's Open Questions that belongs to a **later** phase, such as how an invitation reaches someone without an account, and run `/andthen:decide "<the fork>"` in a fresh session. When it asks, record the ADR as `Proposed`, not `Accepted`. It lands in `docs/adrs/` next to the first. If you already committed in step 5, commit it on its own: `git add docs`, then `git commit -m "Add proposed ADR"`. It must not touch the view-only slice: if it does, you picked a fork from the wrong phase.

---

## F4 – Plan

**Skill:** `plan`, then `visualize`.

### Input

`<feature-dir>/prd.md`, the ADR and `docs/DECISIONS.md`, and the glossary. `plan` reads the Index documents whose triggers match, so you don't paste any of them in.

### Steps

1. **Know what a FIS is before you get one.** Your facilitator walks through a FIS (Feature Implementation Specification) on screen: [the reference plan's first story](../solutions/f4-shared-lists-whole-prd/s01-share-a-list-and-read-it-as-its-recipient.md). A FIS is the contract `exec-plan` builds one story from. The format is easy; the decisions are in a few places:
   - **Intent** and **Expected Outcomes**: why the story exists, and what is true when it is done. Each outcome has an `[OC01]`-style tag.
   - **Acceptance Scenarios** in Given/When/Then, each tagged to an outcome: the edge cases get decided here, before any code. What happens when the owner shares with an unregistered email? What can the recipient *not* do, and how would you observe it? Answer both for yourself now: step 4 checks them against your FIS.
   - **Scope & Boundaries**: the Work Areas (the files the story touches) and **What We're NOT Doing**, parked on purpose.
   - **Architecture Decision**: a pointer to your ADR, not a new debate.
   - **Tasks**, each with a `Verify` line in one of three forms: a test (`file#test`, which may be one the task itself writes), `cmd:` or `inspect:`. The first two run. `inspect:` needs a reader.
2. **Plan the PRD.** In a fresh session:
   ```text
   /andthen:plan <feature-dir>
   ```
   `plan` decides whether the PRD is one story or several, asks about missing requirements, writes `plan.json` and a FIS per story, reviews them together, then runs a final round of open questions. It is the slowest run of the day and stops for your answers several times, `clarify`'s questions included when it amends the PRD. It writes no code. **Do not run `exec-plan` yet.**

   **Read every question**, and change or reject at least one recommendation: an answer you did not read is a requirement you did not choose. A reading the run can defend on its own is not asked: it becomes an `ASSUMPTION:` line in the FIS, listed under `Assumed:` in the closing reply. If nothing was asked that you disagree with, pick one `Assumed:` line you would settle differently and have the FIS amended, and the PRD too if it changes a requirement.

   **Expect two to four stories**, following the MVP boundary you set in F2. One story is an answer too. More than four means your MVP is wider than the lab's: tell your facilitator before F5, because F5 runs every story.

   While it works, and never while it waits for your answer, read the rest of the reference FIS from step 1. Its scenarios are another run's answers to the questions your run is asking you.
3. **Read the plan.** Still in the same session, open `plan.json`:
   - How many stories, each one's `scope`, and the `dependsOn` edges: every order the run must keep, including two stories that change the same or adjacent lines. Which stories could run at the same time?
   - Any `OVERSIZE:` line: a story too big for one run, which the skill re-cuts or puts to you in the final round. A well-cut plan has none.
   - Where the story seams fall relative to your ADR and glossary.
   - Whether story S01 is a **walking skeleton**: the thinnest end-to-end path of the main flow, which every story that thickens it lists in `dependsOn`.
4. **Read story S01's FIS.** Open `<feature-dir>/s01-<name>.md`. Do its scenarios settle step 1's edge cases the way you would? Are its tasks grounded in real files (routes, models, templates)? Does **Architecture Decision** point at your ADR? Before you `/clear`, ask: *"Which scenario in this plan is weakest proved, and what did you assume about the code?"* If it names a real gap, have the FIS amended now.
5. **See it as a picture.** `plan.json` is data, and a dependency graph is easier to read drawn. In a fresh session:
   ```text
   /andthen:visualize <feature-dir>/plan.json "story dependencies, and which stories could run at the same time"
   ```
   It writes one self-contained page, `.agent_temp/visualize/plan.html`, which is never committed. If it reports the page **unchecked** (no browser in reach), open it yourself. Did you read the parallel stories right in step 3? AndThen Studio's Plan board shows the same plan live and follows F5's run story by story. Your facilitator has it on the projector, and running Studio yourself is optional ([AndThen Guide, Studio tab](https://it-huset.github.io/agentic-engineering-2026/andthen-guide.html#studio)).
6. **Commit any PRD change.** F5 starts with nothing uncommitted but the bundle. Your answers can edit `prd.md`, and sometimes `docs/PRODUCT.md`. Read `git diff`; if you agree, commit by path:
   ```bash
   git commit -m "Amend shared-lists PRD from planning" -- <feature-dir>/prd.md docs/PRODUCT.md
   ```
   Leave `plan.json` and the FIS files uncommitted: `exec-plan` commits each FIS with its story.

### Output

`<feature-dir>/plan.json` and one FIS per story beside it (`s01-<name>.md`, `s02-<name>.md`, …), every story `pending`, plus any PRD amendment committed. (Story IDs and scenario IDs both start at `S01`; this lab always says "story S01" or "scenario S03" to keep them apart.) The skill closes on a `Next (fresh session):` line for `exec-plan` on story S01's FIS. Don't run it: F5 runs the whole plan.

### Verify

A spec you can't verify against isn't a contract. Check story S01's FIS, and skim the others for the same.

- [ ] Every acceptance scenario is **observable**: you could click or query something to confirm it, and it has a way to be proved, either a bound `Proof` on an existing test or a task `Verify` in one of the three forms.
- [ ] Each scenario traces to an Expected Outcome (`[OC01]` tags).
- [ ] **What We're NOT Doing** is explicit; you can say what the story won't do.
- [ ] The **Architecture Decision** matches your ADR instead of reopening it, and the FIS uses your glossary's terms.
- [ ] Every story is **execution-sized**: no `OVERSIZE:` is left unanswered, and each story is one coherent vertical slice you could demo, not a layer.
- [ ] `plan.json` has every story `status: pending`, and the `dependsOn` edges match what you read in the FIS files.
- [ ] You opened the visualized plan and can point at two stories that could run at the same time, or say why none can.
- [ ] You changed or rejected at least one recommendation, or had one `Assumed:` line amended, and can say why.
- [ ] You logged a friction row for this step, or can say there was none.

### Sizing check

*Was a plan the right amount of structure?* For view-only sharing, which touches the data model and permissions: yes. For renaming a button: no, that is `implement-fix`. `plan` chose the number of stories, not you: several means the slice was too big for one fresh-context run, and a bigger single spec would only hide that. On your own case, take the slice when `OVERSIZE:` asks.

### Going deeper

Pick the story in your plan you would have cut differently. If your plan has one story, use [`solutions/f4-shared-lists-whole-prd/`](../solutions/f4-shared-lists-whole-prd/) instead. Write, in `.agent_temp/f4-my-cut.md`, the two stories you would make of it: one scenario each, and the `dependsOn` edge between them. Is each still a vertical slice you could demo, or did you cut by layer? Change nothing in `<feature-dir>`.

---

## F5 – Implement

**Skill:** `exec-plan` on the plan.

### Input

The plan from F4: `plan.json` and a FIS per story. Start on `feat/shared-lists` with `uv run pytest` green and `git status` showing nothing but the F4 bundle (`plan.json` and the FIS files), which `exec-plan` commits story by story. If anything else is uncommitted, commit it by path first.

### Steps

1. **Read the FIS the way the agent will.** Open story S01's FIS. Read one task and its `Verify` line. The FIS tells you what to build and how to check it. You own the intent and the boundaries; the agent owns the code inside them.
2. **Run the whole plan.** In a fresh session:
   ```text
   /andthen:exec-plan <feature-dir>/plan.json
   ```
   If `plan`'s `Next` line named one story's FIS, run the plan anyway: the lab's order wins. The loop you would do by hand (change, run the check, repeat) is what the skill runs. If it asks about the branch, stay on `feat/shared-lists`. It runs the stories one at a time, in `dependsOn` order, each in a fresh subagent, and asks nothing more unless a discovery contradicts a later story. Permission prompts still stop it, so check back. Watch for:
   - **Each story, whole.** Tasks in FIS order, each passing its `Verify` before the next, tests written through the `testing` skill. **Falsifiability**: a test must fail when the behavior it protects is removed. Then every `Proof` and `Verify` target, one line per proof: what ran, the exit status, the runner's result line.
   - **A fresh reviewer per story** (`review --quick --fix`): findings, not a verdict, which F6 gives. A story with screens also gets a browser check by a second fresh reviewer (`visual-validation`): expect extra permission prompts.
   - **A commit per story.** A brief subject with `Story-ID:` and `Plan:` trailers, and the story's row in `plan.json` set to `done`.
   - **Between stories.** What a finished story discovered goes into every unstarted story's FIS under `## Discovered Requirements`, as a `chore` commit. A `simplify-code` pass may add a `refactor` commit; it can tidy code beside the story's own, so read its file list.
   - **The final check.** After the last story it runs the full test tier and the cross-story checks once on the combined tree.
   - **The report.** `Scope:` (every story done, or which failed) and `Verification:` first, then each story's *How it works* and `Reviewed:` line, one *Where to read closely* list, and one `Decided without asking:` list by story ID: every line on it is a call you did not make, so read it. It ends on `Next (fresh session):` for the plan-level review.

   A red gate is work to finish, not a caveat. A failed story's dependents are skipped, and the report gives the way out: `review --fix` over the story's changed paths, then `exec-plan` again on the same plan.

   **While it works**, write two lines in `.agent_temp/f5-predictions.md`: the file you would read most closely, and the FIS line you expect the run to guess at. When story S01 turns `done` in `plan.json`, read its `## Implementation Observations`, then story S02's FIS: name one line you would change before it runs, and one you can now confirm. Later, check what the run appended under S02's `## Discovered Requirements`. Change nothing: the run is writing these files. Before you `/clear`, compare your predictions with the report, which lives only in the session.
3. **Read what it learned.** Open the `## Implementation Observations` section at the bottom of each FIS: traps, drift from the spec, things it noticed but did not touch. They feed the `Learnings` that `ship` writes in F7.

### Output

The feature in code, committed story by story. `plan.json` shows every story as `done` with a `verified` summary.

### Verify

The agent attested. You still check, and it is cheap because each FIS says exactly what to check.

- [ ] The report says `Scope: complete` and `Verification: passed`.
- [ ] In `plan.json`, every story is `status: done` and its `verified.summary` quotes a **run** check: the command, its exit status, and the runner's own result line. "Looks right" and an exit code alone don't count.
- [ ] **Run one of those commands yourself.** Same result?
- [ ] `git log --oneline` shows one story commit per story, each with `Story-ID:` and `Plan:` trailers, plus `refactor` commits where a simplify pass changed something and a `chore` commit for each round of discoveries carried forward. `git status` is clean: you started with only the F4 bundle uncommitted, and `exec-plan` committed it with the stories.
- [ ] Each story's `completedTaskIds` in `plan.json` lists every task in its FIS. A FIS changes only in its two tail sections, `## Discovered Requirements` and `## Implementation Observations`.
- [ ] **Check it in a browser yourself.** Start `./run.sh`, register a second user in a private window, then share a list with them as the demo user (sharing needs an account behind the email), and check that they can read the list but not change it. Then revoke and reload as the second user. If you see shares you did not make, the run's visual checks left them: ignore them.
- [ ] Each story's `Reviewed:` line says a fresh reviewer looked, and you know what it left open.
- [ ] You logged a friction row for this step, or can say there was none. A run that stopped, or a check you had to redo by hand, is a row.

> **Tests pass is not it works.** Green tests prove the scenarios `plan` wrote in F4. Whether those were the right and complete scenarios is F6's question. If a scenario could not be proved because it was written un-observably, fix the *spec*, then re-run.

### Sizing check

*Was `exec-plan` on the whole plan the right amount of structure?* For real FIS files with tasks across the data model and permissions, yes: a proof loop per task and a fresh context per story. With one story, `exec-plan` on its FIS does the same. A one-sentence change has no FIS: `implement-fix` gives the same verify discipline. Parallel worktrees (`--worktree`) and unattended runs (`--auto`) are catalog exercise X5.

### Going deeper

Could the stories that thicken story S01 have run at the same time? Run `git show --stat` on each story commit and compare the files. Two stories that changed the same file without a `dependsOn` edge between them would have collided under `--worktree`. Write what you find in `.agent_temp/f5-parallel.md`, and whether you would add an edge. Change nothing: F6 reads the plan as it is.

---

## F6 – Verify and review

**Skill:** `review --fix`.

### Input

The committed feature from F5, `plan.json` (every story done) and the FIS files. Re-read the FIS files' **Acceptance Scenarios**: that is your independent checklist, not the agent's attestation.

### Steps

1. **Manual: hunt for a gap yourself.** Take the scenario where a recipient must **not** change a view-only list, *including by sending the request directly* (story S02 in the reference plan; yours may cut it differently). Your repo ships no planted bug: this tests your own implementation, in three moves, from a clean tree:
   - **Try it as the viewer, bypassing the UI.** Find the access check in the mutating handlers (`src/app/routes/todos.py`, `src/app/routes/todo_lists.py`), following any shared function to where the check is made. Then send a mutating request as the recipient: replay an owner's request from the browser's network tab with the viewer's session cookie (*copy as cURL*), or write a scratch test in `.agent_temp/` with the test client, run as `PYTHONPATH=. uv run pytest <file>` so it can import `tests.conftest`. Does the server refuse it (403), or does only a hidden button stop a viewer?
   - **Read the scenario's test.** Does it drive the **route**, or only click the UI? A test that only clicks the UI never asked the real question.
   - **Falsify the test.** Weaken the server-side check in one handler (from owner to viewer, say), run `uv run pytest`, then `git restore <file>`. Red counts only when a recipient test fails on the refusal while the owner's tests pass: commenting the check out can crash the handler and turn everything red for the wrong reason. **Green means the suite is lying**: it asserted what the UI shows, not the invariant the server must hold.

   Either outcome is useful: you confirmed the rule by evidence, or found the gap yourself. Not your bug, unless your ADR or FIS settled it: a stranger gets 403 on todo routes but 404 on list routes, which predates the feature (`GAP-D08` in `docs/requirements-discovered.md`).

   Write your notes in `.agent_temp/f6-hunt.md` before step 2, because the review writes its report while it works. Then `git status --short` must print nothing: the review must read your real check.
2. **With AndThen: run the plan-level review.** In a fresh session, paste the line `exec-plan` printed:
   ```text
   /andthen:review --fix <feature-dir>/plan.json
   ```
   A fresh reviewer that did not write the code checks it against the FIS and PRD, chaining the lenses it picks: `code`, `gap` (does it match the FIS), `security` (this diff touches authorization) and `outcome` (does it solve the PRD's problem). A large diff (20 or more changed files, 1000 or more changed lines, or three or more top-level modules) is split across reviewers, then a pass over the seams. It proves coverage before its verdict and routes each finding **Fix** (mechanical, safe to apply) or **Note** (for you). `--fix` applies the Fix findings in one round, tests first, and commits them by path. This is the heaviest step for your quota. The report lands beside `plan.json`, gitignored.

   **While it works**, do F5's Going deeper if you skipped it, or read F7's *What stays and what goes*. Not F6's own Going deeper: it changes a tracked file.
3. **Compare the report with your hunt.** Did review prove the bypass you suspected, citing the unguarded handler? Did it confirm the scenarios that genuinely pass, and correctly dismiss things you parked in **What We're NOT Doing** (no "you forgot editor roles")?
4. **Settle the rest.** In the report's `## Remediation Status`, Fix findings are resolved or deferred with a reason; **Note** findings wait for you: fix, defer on purpose, or drop with a reason. The run ends on one question covering every Note: slow down here. A deferred finding goes to `docs/TECH-DEBT-BACKLOG.md` once you approve it. The `Next (fresh session):` line is in the skill's output, not in the report file:
   - Usually `ship`.
   - A follow-up `review --fix`: run it, because a session that did not apply the fixes should re-read them.
   - `Next: blocked`: a CRITICAL or HIGH finding is deferred. Settle it before F7.
   - A `decide` on the report: the review left a finding about the design itself. The lab's order wins: go on to F7 and type the `ship` command from its step 2. In F7 step 3, check that `ship` lists those findings under *What stays open*. If one is CRITICAL or HIGH, `ship` asks whether to ship anyway, and that is the Note you explain in Verify.

   Resist "while I'm here" cleanup: surface out-of-scope things, don't bundle them in. A Note's recommendation to fix something outside this feature is still yours to turn down.
5. **Re-run the checks yourself** after the last fix round, the follow-up review's included: `uv run pytest`. A run before a later fix round no longer counts.

### Output

A review report beside `plan.json`, the Fix-routed findings applied and committed (`git log` shows the commit; no Fix findings, no commit), and the skill's `Next (fresh session):` line, for `ship`, or for a `decide` you park.

### Verify

- [ ] The overall readiness is **PASS**, or **FAIL** with a `**Remediated**:` line under the report's title and every finding behind it resolved. No CRITICAL or HIGH finding is open: a *deferred* one counts as open. If a Note you chose to keep holds readiness back, you can say why.
- [ ] Every acceptance scenario traces to evidence that was actually run, in the report's coverage matrix, and you spot-checked one.
- [ ] The direct-request path is refused server-side, and a test that drives the route fails on the refusal if the check is weakened.
- [ ] Every **Fix** finding is resolved with evidence, and every **Note** is decided by you, not waved through.
- [ ] No fix crept past the FIS (no editor roles, no notifications).
- [ ] Any follow-up review the report asked for has run, and `uv run pytest` passes after the last fix round. You can say in one sentence how much you trust this change and why.
- [ ] You logged a friction row for this step, or can say there was none. A finding you disagree with is a row.

### Sizing check

*Was a full `review` the right weight?* For an authorization-bearing feature touching mutating routes, yes: a missed enforcement check is a real vulnerability, so you want spec fit, code, and security together. For a one-line copy tweak mid-flow, a full report is overkill: `review --quick` gives one pass's findings inline. Match the review weight to the risk of the change. If the feature has a UI surface, the UI lens is `visual-validation` (X2).

### Going deeper

Falsify a second test, once no run is working. Pick another acceptance scenario, find the line of code that makes it true, weaken it, and run `uv run pytest`. Put it back with `git restore <file>`. Red in that scenario's test, not a crash everywhere, means the test protects the behavior. Green is a finding review did not report: log it as a friction row, with the scenario and the test.

---

## F7 – Ship and hand off

**Skills:** `ship`, `handoff`.

### Input

A reviewed branch: `plan.json` with every story done, a clean review, and the `Next (fresh session):` line `review` printed, for `ship`, or for a `decide` you park (step 2 has the `ship` command either way). The pull-request target is your own repo created from this one.

### What stays and what goes

`ship` deletes files, on your yes. Know which before you answer:

| After the merge | Which files | Why |
|-----------------|-------------|-----|
| **Stays on `main`** | `docs/PRODUCT.md`, `prd.md` (gains a `> **Shipped**:` line when the bundle is deleted), the ADRs and `docs/DECISIONS.md`, the glossary, the code and its tests, `docs/LEARNINGS.md`, `docs/TECH-DEBT-BACKLOG.md` if a run created one | They describe the product, and the next piece of work reads them |
| **Lived on the branch only** | `plan.json` and the FIS files | A plan governs one branch and goes stale when it merges. `ship` first moves what the FIS learned into Learnings, then deletes them if you say yes |
| **Never left your machine** | review reports (gitignored), everything in `.agent_temp/`: handoffs, visualize pages, your own notes | Working files for one run |
| **On GitHub** | the pull request, your friction issues | The pull request text carries the intent and the proof once the plan files are gone |

Two rules, one per part of the course, because they differ:

- **In this lab: delete, then squash-merge.** That is AndThen's default and what most teams will do.
- **In the case work: answer keep.** This is the course's deliberate exception. There the artifact trail is what you deliver, and your facilitator reads the gates from the files in your repo. A kept `plan.json` gets a `shipped` marker, so `now-what` reads it as finished.

### Steps

1. **Look before you ship.** `git remote -v`, `git status` and `git log --oneline`. `origin` should be your own repo, `<your-account>/agentic-engineering-2026`: that is where `ship` pushes and opens the pull request. The plan bundle (`plan.json` and the FIS files) is tracked, because `exec-plan` committed it with the stories.
2. **Run `ship`.** In a fresh session:
   ```text
   /andthen:ship <feature-dir>/plan.json
   ```
   What it does, in order:
   - **Checks for open work** (a story not done, an open CRITICAL or HIGH finding, a load-bearing check the plan-level review found failing). Only if it finds some does it name it and ask once whether to ship anyway; open MEDIUM or LOW findings raise no question.
   - **Lands what the FIS learned.** It reads each FIS's `## Implementation Observations` and writes the real traps as `docs/LEARNINGS.md` bullets. The rest it *recommends* (a `Decisions` line, a `decide` run); it does not write them for you.
   - **Writes the pull request** for the merge decision: the intent, the outcomes, the proof of each (from `verified.summary`), the review's verdict, and the door type with what breaks if it is wrong. Then where to read closely, what stays open, a `## Decided without asking` table (the choice, where it is recorded, what would change it) and a closing `## Ship summary`.
   - **Commits** the Learnings, and anything still uncommitted (F6's `review --fix` already committed its fixes).
   - **Asks once before anything leaves the machine**: base branch, the commits leaving, title and body, and for a ready plan whether to **delete `plan.json` and the FIS files**, recommending deletion. It also offers screenshots of the pushed commit without recommending them; the lab does not need them. A clone with no remote gets only the question about the bundle.
3. **Read the PR text before you say yes.** Could a reviewer who never saw your chat tell what the change is for and how it was proved? Its proof comes from `verified.summary`, written before F6's fixes, so the test count can be lower than your last run: if the text doesn't say so, have a line added, and answer only once you see the changed body. Then answer:
   - **Your own repo as the target:** accept the recommended delete and say yes.
   - **`origin` is the course repo or a fork of it:** say no, so nothing is pushed toward the course repo. The skill prints the title, the body and the commands to run later, and deletes nothing.
   - **No remote at all:** answer **keep**. A delete goes ahead at once here, and nothing was pushed.

   If you did not push, copy the title and body into `.agent_temp/f7-pr.md` now: the PR text exists only in this session. (`ship --auto` asks nothing: it pushes and opens the pull request, so do not use it here.)
4. **Check the aftermath.** `git log` shows the Learnings commit, and `docs/LEARNINGS.md` holds what passed the test for a durable trap, often one bullet; the output says why it left out the rest. If `ship` created the file, `CLAUDE.md` gained its Index line in the same commit. If you said yes: the deletion is committed before the push, `git ls-files <feature-dir>` shows only `prd.md` (`ls` also shows the gitignored review report), and `prd.md` gains a `> **Shipped**: ...` line. If you answered keep, `plan.json` carries a `shipped` marker. If you said no, nothing is stamped.
5. **Merge the pull request.** Only if you said yes and the pull request is open in your own repo. GitHub does not let you approve your own pull request, and your repo needs no approval, so merging is the decision. The recommendation is github.com, where you see what gets merged: choose **Squash and merge**, confirm, and click **Delete branch**. The branch becomes one commit on `main`, so `plan.json` and the FIS files never reach its history. Or from here, with the URL `ship` printed:
   ```bash
   gh pr merge <PR URL> --squash --delete-branch
   ```
   After a merge on github.com, update your clone, because you are still on the feature branch:
   ```bash
   git switch main
   git pull
   git branch -D feat/shared-lists
   ```
   `-D`, because git does not see the squash commit as the same changes. Merged with `gh … --delete-branch`? It already switched you to `main` and deleted the local branch: run only `git pull`.
6. **Hand off.** The end of a day, or a session that must end mid-work, is a boundary your context does not survive. Run:
   ```text
   /andthen:handoff "next: start my case on day 2 – labs/case-work.md, step 1"
   ```
   Durable knowledge goes to `docs/LEARNINGS.md`; a structural decision is *recommended* to `decide`, never written as an ADR; the rest goes to `.agent_temp/handoff/handoff-<UTC-ts>.md`: next focus, where you are, open questions, what was tried, the recommended next skill, and an Index of artifacts by path. Secrets are redacted, but the file is not private.
7. **The handoff test.** This is the check that your artifacts, not your chat, carry the work. Run `/clear` (or open a new session), and paste the resume line the skill printed:
   ```text
   Resume from .agent_temp/handoff/handoff-<UTC-ts>.md
   ```
   Then ask: *"What is the state of the shared-lists work and what is the next step?"* The fresh session should answer from the handoff and the files it points to. If it can't, fix the handoff, not the prompt. Each question it had to ask you is a friction row, except one: where your case repo is, which the handoff cannot know.
8. **Read your friction log back.** A log nobody reads is noise, so the loop closes here:
   ```bash
   gh issue list --label friction
   ```
   Pick the two rows that cost you most. For each, decide where the fix belongs, in this order: a test or check the agent runs, the spec, a skill or hook, a document the rules file points to, and last a line in the rules file. Write it as a comment, concretely enough that someone could do it:
   ```bash
   gh issue comment <number> --body "Route: a line in todo-app/CLAUDE.md – run uv run pytest before reporting done."
   ```
   Close a row only when its fix exists. Your facilitator routes two rows from the room aloud; in the case work your team does this at every presentation.

### Output

A merged pull request (or, if you did not push, its title, body and commands saved), new `docs/LEARNINGS.md` bullets, the plan bundle deleted (if you pushed) or marked `shipped` (if you kept it), a handoff a fresh session resumed from, and a friction log with two rows routed.

### Verify

- [ ] The PR body states intent, outcomes, proof per outcome, and door type with blast radius, before any per-story detail.
- [ ] If you said yes: `plan.json` and the FIS files are gone from the branch; `prd.md` remains and carries a `> **Shipped**:` line. You know why: specs govern one branch and never merge, so the PR body and the PRD carry the intent afterwards. If you answered keep, `plan.json` has a top-level `shipped` entry. If you said no, the bundle is intact.
- [ ] Each new Learnings bullet traces to an Implementation Observation you can find in a FIS in git history.
- [ ] If you pushed: the pull request is squash-merged, and your clone is on an up-to-date `main` with the feature branch deleted.
- [ ] The handoff names artifacts **by path**; it does not paste them.
- [ ] The fresh session passed the handoff test.
- [ ] You can say, for `plan.json`, the FIS files, `prd.md` and the review report, where each is now and why.
- [ ] Two friction rows carry a `Route:` comment that names a concrete change.

### Sizing check

*Did the change need `ship`'s full close-out?* For a plan: yes. For a one-sentence fix: `implement-fix`, which commits the verified change, then `ship`, which just opens the PR with no bundle to land. When the plan is not ready, `ship` names the open work and recommends finishing first. If you ship anyway it recommends keeping the bundle and opens the PR without the close-out, which is the per-story PR case. `handoff` is for a session that must end mid-work or has grown heavy; a short task that finishes in one sitting needs none.

### Where an issue tracker fits

You ran the loop without a tracker, and that works. When your team has one, it connects at three points, none of them part of this lab:

- **In.** A tracker item can be the starting point: give `clarify` or `plan` the issue URL instead of a sentence.
- **Out.** `tracker publish` projects a PRD and its plan into a parent issue and one child issue per story, so people outside your session can follow the work ([X4](x4-show-plan.md)).
- **Backlog.** `tracker triage` labels incoming items and routes each one toward implementation or a human decision ([X8](x8-ship-backlog.md)).

The files stay the source of truth, and the tracker is a view of them. Your friction log already lives there, as issues.

### Going deeper

Check the outcome, not the code. In a fresh session on `main` after the merge:

```text
/andthen:review --mode outcome <feature-dir>/prd.md
```

The outcome lens reads what was built against the problem the PRD set out to solve. F6's review usually runs this lens too. Does this run report anything that one did not? If it does, ask what changed between the two runs.

---

## What's next

You have run the whole loop once, and it ends at a merged pull request. The case work is the same loop on a case you are handed, built from an empty repo, sized to each piece of work, with a gate at each artifact. It starts on Day 2: [`labs/case-work.md`](case-work.md) takes you from the brief to the first pull request.
