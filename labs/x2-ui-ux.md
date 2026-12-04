# X2 – UI/UX

**What you do:** take your design past the MVP's wireframes: a design system and clickable mockups when the surface is broad, and a check of each built screen against its design.

**Why it matters:** an agent that builds a screen with no design invents one, and afterwards nobody can say whether it is right. A design is cheap to change. A built screen is not.

**What you have at the end:** for a built screen, visual-validation findings ranked P1 to P3 against its wireframe or mockup. A design system and mockups if the surface earns them. Wireframes only for screens that case-work step 6 did not cover.

**Deck:** [English](https://it-huset.github.io/agentic-engineering-2026/slides/decks/x2-ui-ux.html) · [Svenska](https://it-huset.github.io/agentic-engineering-2026/slides/sv/decks/x2-ui-ux.html)

> **Skills:** `ui-ux-design`, `visual-validation`

## When to pull it

In case work, wireframes for the MVP's screens are not this exercise: they are step 6 of [`case-work.md`](case-work.md), before every plan. Pull X2 for what comes after them: a design system, clickable mockups, or checking a built screen. Outside case work, pull it when one of these is true:

- **Your plan builds a screen that does not exist yet:** a page, dialog, form or list. *Check:* the PRD or a FIS describes it, and `docs/wireframes/<feature>/` has nothing for it.
- **`clarify` pointed you here.** *Check:* its `Next (fresh session):` line named `ui-ux-design`, or the PRD's *Decisions Log* records that design runs before planning. If that line asks for a design system first and you have only one or two screens, ask for wireframes instead (step 4).
- **A built screen needs checking** against a wireframe or a design reference.

**Skip it** when the work has no UI surface: an API, a script or a logic change. Designing screens for a case with no UI is the design version of writing an ADR for a typo.

## Input

Your team's `<feature-dir>/prd.md` and, in case work, its wireframes in `docs/wireframes/<feature>/` from step 6. To practise on a case with no UI, use the shared-lists PRD, [`solutions/f2-shared-lists-prd.md`](../solutions/f2-shared-lists-prd.md), in place of `<feature-dir>/prd.md`: its UI surface is a share dialog and a member list, built from the Shoelace components `todo-app/` already uses.

## Output

- **Research:** a job-to-be-done sentence, the two to five primary journeys, an information-architecture sketch, constraints (accessibility, device), and open questions.
- **Wireframes:** grayscale HTML in `docs/wireframes/<feature>/` (for example `docs/wireframes/shared-lists/`), a `page-inventory.md`, one page per screen **and** state. No design-system tokens.
- **Design system (only if the surface is broad):** `docs/design-system/DESIGN.md` (tokens and rationale) and `showcase.html`.
- **Mockups (only once a design system exists):** clickable hi-fi pages in `docs/mockups/<feature>/`, built from the design system and checked for contrast, off-token values and dead links.
- **Visual validation:** `docs/VISUAL-VALIDATION.md` once per project, then findings per screen, state and viewport, each classified P1, P2 or P3.

## Steps

1. **Gate it.** Write one line: "This work has a UI surface because ____." If you cannot finish the sentence, stop here. Steps 2–4 make wireframes: if case-work step 6 already wireframed these screens, go to step 5.
2. **Manual: sketch the riskiest screen by hand.** For the share dialog, in `.agent_temp/x2-sketch.md` or on paper: the fields, the **empty** state, the **error** state ("no account for that email"), the **already shared** state, and the member list with a revoke control. Then name which existing component you would reuse (in your app's templates and static assets; in `todo-app/` that is `src/app/templates/` and `src/app/static/`) before you invent a new one. The drawing is easy. The states it forces you to confront are the skill.
3. **Flows, if they are unclear.** In a fresh session:
   ```text
   /andthen:ui-ux-design "research the shared-lists flows" <feature-dir>/prd.md
   ```
   The skill reads your phrasing to pick the mode and names it in one line, so you can redirect. Research answers in the chat, with no file. If it ends with open questions, it closes on `clarify`.
4. **Wireframes.** In the same session if you ran step 3, because research is not saved to a file, else in a fresh one:
   ```text
   /andthen:ui-ux-design "wireframe the share dialog and the member list, all states" <feature-dir>/prd.md
   ```
   It builds a page inventory first, then one wireframe per screen and state, then validates them at four viewports (this needs browser automation; if none is available it says validation was not run, and why).
5. **Design system and mockups, only for a broad surface.** A whole collaboration surface across many screens earns tokens and components. One dialog does not.
   ```text
   /andthen:ui-ux-design "create a design system for the collaboration screens" <feature-dir>/prd.md
   /andthen:ui-ux-design "mock up the share dialog and the member list" <feature-dir>/prd.md
   ```
   The first writes `docs/design-system/DESIGN.md` and `showcase.html`. The second builds clickable hi-fi mockups from those tokens into `docs/mockups/<feature>/`. Mockups asked for with no design system run as wireframes, and the skill says so. One request can chain modes, each feeding the next: "research the flows, then a design system, then mockups".
6. **Plan from the design.** The design comes **before** `plan`, so the FIS can point at the wireframes or mockups. `ui-ux-design` closes on `plan` for your requirements. If a plan already exists, re-plan the UI stories: `/andthen:plan "story S02 of <feature-dir>/plan.json – wireframes now in docs/wireframes/shared-lists/; revise its FIS"`.
7. **Set up visual validation, once.** After the app can be served:
   ```text
   /andthen:visual-validation --mode setup
   ```
   It serves the app, proves each capture path by opening a shot, and writes `docs/VISUAL-VALIDATION.md` with the serve command, capture commands, routes and states, breakpoints and references. It writes only commands it proved, and lists a view it could not capture as a gap. `exec-plan` uses this document when it validates UI work.
8. **Validate the built screens.** After a UI story is built:
   ```text
   /andthen:visual-validation "share dialog and member list, mobile and desktop" docs/wireframes/shared-lists/
   ```
   Name `docs/mockups/<feature>/` instead if you made mockups. It lists every difference from the reference **before** it gives a verdict. An open P1 Critical or P2 Major finding fails it; P3 is reported. A view with no usable capture is `not judged`, and the verdict is then incomplete, never pass.

## Verify

- [ ] You passed the gate honestly: there is a UI surface.
- [ ] Every screen **and state** the plan builds has a wireframe: empty, error, already-shared and loading, not just the happy path.
- [ ] The wireframes reuse the app's real components before inventing new controls. Mockups, if you made them, use the design system's tokens.
- [ ] The FIS cites the wireframes (as an asset it builds against), so the implementer does not guess the layout.
- [ ] After the build, `visual-validation` ran with no open P1 or P2 finding, and any `not judged` region is accounted for.

## Sizing check

*Does this surface earn this much design, or any?* A share dialog earns wireframes: real states, a real interaction to get right. A single field added to an existing form earns none. A whole collaboration surface across many screens earns a design system, and mockups once you want those screens approved in its look. An API-only change earns nothing from X2. Sized the same way as `decide` and `domain`, gated on one question: is there a UI?
