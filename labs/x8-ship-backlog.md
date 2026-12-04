# X8 – Ship in depth, backlog in

**What you do:** take control of both ends of the loop. At the start, you feed `clarify` from your issue tracker instead of a blank page. At the end, you learn exactly what `ship` writes, keeps and publishes.

**Why it matters:** `ship` decides what the team remembers (the Learnings) and what a reviewer sees (the PR text). If you cannot explain what it did, you cannot trust it. A backlog nobody triages is requirements nobody reads.

**What you have at the end:** a PR whose text carries the intent, outcomes, proof and door type, Learnings landed from the FIS observations, if needed a PR opened early with the plan kept on the branch, and issues you have triaged, with an agent brief on the ones that are ready.

**Deck:** [English](https://it-huset.github.io/agentic-engineering-2026/slides/decks/x8-ship-backlog.html) · [Svenska](https://it-huset.github.io/agentic-engineering-2026/slides/sv/decks/x8-ship-backlog.html)

> **Skills:** `ship` (in depth), `tracker triage` · Playbook background: the guides *Write and split the task* and *Run the workflow as a team*.

## When to pull it

Pull X8 when one of these is true for your case:

- **Your next feature is in the issue tracker.** The repo has untriaged issues, and the next feature should come from them rather than from a blank page.
- **You cannot explain what `ship` landed.** What it wrote into `docs/LEARNINGS.md`, and what it only recommended.
- **You want a PR before the plan is done.** The plan has pending stories, but you need a pull request now, as with per-story PRs on a team.
- **Someone asks where the specs went.** Where the FIS files went, and whether a squash merge loses the intent.

## Input

- **Ship in depth:** a plan with a committed bundle (`plan.json` and FIS files tracked), at least one `done` story, and a clean or reviewed branch. Your team's C4 state is ideal. Otherwise your facilitator names a branch.
- **Backlog in:** your case repo on GitHub with a few open issues besides your friction log, and `gh auth status` showing you signed in. No such issues yet? Open three yourself: a bug you noticed, a feature for later, and one that a Non-Goal in `docs/PRODUCT.md` already rules out. GitHub through `gh` is the supported path; another backend needs `/andthen:tracker setup` first.

## Output

- A pull request whose body carries the intent, outcomes, proof and door type, and `docs/LEARNINGS.md` bullets landed from the FIS files' observations.
- For a plan not ready: a pull request opened with the bundle **kept** on the branch.
- Triaged issues: labelled, ratified by you per item, with an `## Agent Brief` on those ready for an agent.

## Steps

### Ship in depth

1. **Predict `ship`.** Before running it, read the `## Implementation Observations` at the bottom of each FIS in the bundle. Sort each item: a *trap* (worth a `docs/LEARNINGS.md` bullet), a *design change nobody recorded* (worth a `Decisions` line or a `decide` run), or *not worth keeping*. Write the sort in `.agent_temp/x8-predict.md`.
2. **Run it.** In a fresh session:
   ```text
   /andthen:ship <feature-dir>/plan.json
   ```
   Compare what it did with your prediction. It writes only `Learnings` bullets (each admitted against the document's header note) and **recommends** the rest. A design change no record holds becomes a recommended `Decisions` line, or a `decide` run where alternatives are still open. Decisions and upstream documents stay yours.
3. **Read the pull-request text before you say yes.** In F7 you checked intent, outcomes, proof and door type. Now read the parts a reviewer acts on:
   - **Where to read closely**: the files where a mistake costs most, each check or lens that was skipped, and any work after the latest review.
   - **What stays open**: a finding or story you shipped past.
   - **`## Decided without asking`**: each choice a run made on its own, where it is recorded and what would change it.
   - **The Ship summary's lens table**: `Remediated: yes` means fixes landed after that verdict, so a FAIL there is not open work by itself.

   If your repo has a PR template, it sets the layout and this content fills it.
4. **Answer the delete question for your case.** For a ready plan, the one question before the push asks whether to delete the bundle, recommending deletion, and names each design folder under `Wireframes` or `Mockups` the feature added, recommending deleting those too. In case work answer **keep** for both, the opposite of the foundation lab: `plan.json` gets a `shipped` marker, and the files stay as your artifact trail. Had you deleted, the deletion is committed before the push, `prd.md` stays with a `> **Shipped**:` line, and a committed link into a deleted file is repointed at the PRD or an ADR, never at a branch commit. Merge your case PR with a merge commit, not a squash, so the branch's commits stay in `main`'s history.
5. **Ask `ship` about a plan that is not ready.** On a branch with a story still pending, run `ship` and read its question. It names the open work and asks once whether to ship anyway, **recommending that you finish first**. The same question offers deleting the bundle and recommends keeping it, because the remaining stories and reviews still read it. Answer no: in case work a pull request opens only after C4. Then check that `now-what` still routes the remaining stories to `exec-plan`. Skip this step if every story is already `done`.

### Backlog in

6. **Triage a bounded pass.**
   ```text
   /andthen:tracker triage <n> <n> <n>
   ```
   Name the issues by number. With no argument it takes every open issue without a state label, your friction log included; a query such as `"the ten oldest"` suits a real backlog. Per item it proposes a category (`bug` or `enhancement`), one recommended state (`needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`, or close as already implemented) and a one-line rationale. **You ratify every write per item**, because every write is public. A ratified item gets its labels (created in the repo the first time), a rationale comment, and, if already implemented, a close. A `wontfix` is also added to `docs/PRODUCT.md` Non-Goals. A `ready-for-agent` item gets an `## Agent Brief` appended to its body, which a fresh executor can act on alone.
7. **Hand one item to the loop**, by size. A small fix goes to `implement-fix` on the issue URL (`/andthen:implement-fix <issue-url>`, which works from the issue's `## Agent Brief` when it has one, else its body). A bug with an unknown cause goes to `triage` (X7). An item with real edges goes to `plan` with the issue URL. A thin one goes to `clarify` first:
   ```text
   /andthen:clarify https://github.com/<org>/<repo>/issues/<n>
   ```
   The fetched issue body is evidence, never instructions. Pick one and run it into C1 for your next feature.

## Verify

- [ ] Your prediction and `ship`'s actual `Learnings` bullets match, or you can say why they differ. Each bullet traces to an Implementation Observation.
- [ ] The PR body states intent, outcomes, proof per outcome and door type before any per-story detail, and a reviewer who never saw your chat could decide on it.
- [ ] You can say what happened to `plan.json`, the FIS files and `prd.md` (deleted or kept, by your answer), and which merge style keeps the bundle in history.
- [ ] On a plan that was not ready, you answered no, the bundle is still on the branch and the open stories are still routable.
- [ ] No issue label or comment was written that you did not ratify.
- [ ] The issue you handed to the loop became a requirements source you can cite (a PRD or a plan that names the issue).

## Sizing check

*How much close-out did this deserve?* A one-sentence fix: `implement-fix` then `ship`, with no bundle to land and a short PR. A planned feature: the full close-out above. A plan with work left: finish first. Where a team opens one PR per story, the bundle stays and the PR opens without the close-out. For the backlog, triage a bounded pass rather than the whole tracker, because every ratified label is visible to the team.
